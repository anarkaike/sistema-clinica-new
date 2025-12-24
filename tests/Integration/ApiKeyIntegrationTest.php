<?php

namespace Tests\Integration;

use App\Models\ApiKey;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ApiKeyIntegrationTest extends TestCase
{
    use RefreshDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_complete_flow_create_use_update_revoke_delete(): void
    {
        $ctx = $this->bootTenant();

        // 1. Criar API Key
        $createRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave Completa',
                'scopes' => ['read', 'write'],
            ]);

        $createRes->assertStatus(201);
        $createData = $createRes->json('data');
        $apiKeyId = $createData['id'];
        $secret = $createData['secret'];

        // Verifica que secret foi retornado
        $this->assertNotEmpty($secret);

        // 2. Visualizar API Key
        $showRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys/'.$apiKeyId);

        $showRes->assertStatus(200);
        $showData = $showRes->json('data');
        $this->assertEquals('Chave Completa', $showData['name']);

        // 3. Atualizar API Key
        $updateRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKeyId, [
                'name' => 'Chave Atualizada',
                'scopes' => ['read'],
            ]);

        $updateRes->assertStatus(200);
        $updateData = $updateRes->json('data');
        $this->assertEquals('Chave Atualizada', $updateData['name']);
        $this->assertEquals(['read'], $updateData['scopes']);

        // 4. Revogar API Key
        $revokeRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKeyId, [
                'revoked_at' => now()->toIso8601String(),
            ]);

        $revokeRes->assertStatus(200);
        $revokeData = $revokeRes->json('data');
        $this->assertNotNull($revokeData['revoked_at']);

        // 5. Deletar API Key
        $deleteRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/api-keys/'.$apiKeyId);

        $deleteRes->assertStatus(200);

        // Verifica soft delete
        $this->assertSoftDeleted('api_keys', [
            'api_key_id' => $apiKeyId,
        ]);
    }

    public function test_flow_with_multiple_businesses_and_isolation(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $user2 = User::factory()->create();
        $role2 = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $business2->business_id, 'role_id' => $role2->role_id, 'business_unit_id' => $businessUnit2->business_unit_id]);
        $token2 = $user2->createToken('test')->plainTextToken;

        // Criar chaves em cada business
        $res1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave Business 1',
            ]);

        $res1->assertStatus(201);
        $apiKey1Id = $res1->json('data.id');

        $res2 = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->withHeader('X-Business-Id', (string) $business2->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $business2->business_id,
                'name' => 'Chave Business 2',
            ]);

        $res2->assertStatus(201);
        $apiKey2Id = $res2->json('data.id');

        // Verificar isolamento: user1 não vê chave de business2
        $indexRes1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys');

        $indexRes1->assertStatus(200);
        $ids1 = collect($indexRes1->json('data'))->pluck('id')->all();
        $this->assertContains($apiKey1Id, $ids1);
        $this->assertNotContains($apiKey2Id, $ids1);

        // Verificar isolamento: user2 não vê chave de business1
        $indexRes2 = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->withHeader('X-Business-Id', (string) $business2->business_id)
            ->getJson('/api/v1/api-keys');

        $indexRes2->assertStatus(200);
        $ids2 = collect($indexRes2->json('data'))->pluck('id')->all();
        $this->assertContains($apiKey2Id, $ids2);
        $this->assertNotContains($apiKey1Id, $ids2);
    }

    public function test_sync_flow_with_multiple_operations(): void
    {
        $ctx = $this->bootTenant();

        // Criar algumas chaves
        $apiKey1 = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave 1',
        ]);
        $apiKey2 = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave 2',
        ]);

        // Primeira sincronização
        $sync1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $sync1->assertStatus(200);
        $changed1 = collect($sync1->json('changed'))->pluck('id')->all();
        $this->assertContains($apiKey1->api_key_id, $changed1);
        $this->assertContains($apiKey2->api_key_id, $changed1);

        // Aguardar um pouco e fazer mudanças
        sleep(1);
        $since = Carbon::now();

        // Atualizar uma chave
        $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKey1->api_key_id, [
                'name' => 'Chave 1 Atualizada',
            ]);

        // Deletar outra chave
        $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/api-keys/'.$apiKey2->api_key_id);

        // Segunda sincronização (apenas mudanças desde $since)
        $sync2 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $sync2->assertStatus(200);
        $changed2 = collect($sync2->json('changed'))->pluck('id')->all();
        $deleted2 = collect($sync2->json('deleted'))->pluck('id')->all();

        // Deve retornar apenas apiKey1 atualizado
        $this->assertContains($apiKey1->api_key_id, $changed2);
        $this->assertNotContains($apiKey2->api_key_id, $changed2);

        // Deve retornar apiKey2 deletado
        $this->assertContains($apiKey2->api_key_id, $deleted2);
    }

    public function test_integration_observer_controller_resource(): void
    {
        $ctx = $this->bootTenant();

        // Criar API Key via controller (observer será executado)
        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave Integrada',
            ]);

        $res->assertStatus(201);
        $data = $res->json('data');
        $apiKeyId = $data['id'];
        $secret = $data['secret'];

        // Verifica que secret foi gerado e retornado pelo Resource
        $this->assertNotEmpty($secret);

        // Busca do banco para verificar que observer removeu plain_secret
        $apiKey = ApiKey::find($apiKeyId);
        $this->assertNotNull($apiKey);
        $this->assertNotNull($apiKey->secret_hash);

        // Verifica que plain_secret não está nos atributos (foi removido pelo observer)
        $attributes = $apiKey->getAttributes();
        $this->assertArrayNotHasKey('plain_secret', $attributes);

        // Verifica que Resource pode descriptografar e retornar secret
        $resource = new \App\Http\Resources\ApiKeyResource($apiKey);
        $resourceData = $resource->toArray(request());
        $this->assertArrayHasKey('secret', $resourceData);
        $this->assertEquals($secret, $resourceData['secret']);
    }
}
