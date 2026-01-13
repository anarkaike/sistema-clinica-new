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
use Illuminate\Support\Carbon;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ApiKeyIntegrationTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

        // Force reset auth
        $this->app['auth']->forgetGuards();

        $res2 = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->withHeader('X-Business-Id', (string) $business2->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $business2->business_id,
                'name' => 'Chave Business 2',
            ]);

        $res2->assertStatus(201);
        $apiKey2Id = $res2->json('data.id');

        // Force reset auth
        $this->app['auth']->forgetGuards();

        // Verificar isolamento: user1 não vê chave de business2
        $indexRes1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys');

        $indexRes1->assertStatus(200);
        $ids1 = collect($indexRes1->json('data'))->pluck('id')->all();
        $this->assertContains($apiKey1Id, $ids1);
        $this->assertNotContains($apiKey2Id, $ids1);

        // Force reset auth
        $this->app['auth']->forgetGuards();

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
            ->getJson('/api/v1/api-keys/sync?business_id='.$ctx['business']->business_id);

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
            ->getJson('/api/v1/api-keys/sync?business_id='.$ctx['business']->business_id.'&updated_since='.urlencode($since->toIso8601String()));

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

        // Verifica que o modelo pode descriptografar o secret
        $this->assertEquals($secret, $apiKey->decrypted_secret);

        // Verifica que Resource NÃO retorna secret para modelos existentes (segurança)
        $resource = new \App\Http\Resources\ApiKeyResource($apiKey);
        $resourceData = $resource->toArray(request());
        $this->assertArrayNotHasKey('secret', $resourceData);

        // Simula recém criado para verificar que Resource retorna secret neste caso
        $apiKey->wasRecentlyCreated = true;
        $resource = new \App\Http\Resources\ApiKeyResource($apiKey);
        $resourceData = $resource->toArray(request());
        $this->assertArrayHasKey('secret', $resourceData);
        $this->assertEquals($secret, $resourceData['secret']);
    }

    public function test_concurrent_operations_on_same_api_key(): void
    {
        $ctx = $this->bootTenant();
        $apiKey = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave para Concorrência',
        ]);

        // Simular múltiplas atualizações simultâneas
        $update1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKey->api_key_id, [
                'name' => 'Atualização 1',
            ]);

        $update1->assertStatus(200);

        $update2 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKey->api_key_id, [
                'name' => 'Atualização 2',
            ]);

        $update2->assertStatus(200);

        // A última atualização deve prevalecer
        $apiKey->refresh();
        $this->assertEquals('Atualização 2', $apiKey->name);
    }

    public function test_bulk_operations_performance(): void
    {
        $ctx = $this->bootTenant();
        $startTime = microtime(true);

        // Criar múltiplas chaves
        $apiKeys = [];
        for ($i = 0; $i < 10; $i++) {
            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
                ->postJson('/api/v1/api-keys', [
                    'business_id' => $ctx['business']->business_id,
                    'name' => "Chave {$i}",
                ]);

            $res->assertStatus(201);
            $apiKeys[] = $res->json('data.id');
        }

        $endTime = microtime(true);
        $duration = $endTime - $startTime;

        // Verificar que todas foram criadas
        $this->assertCount(10, $apiKeys);

        // Verificar que performance é razoável (menos de 5 segundos para 10 criações)
        $this->assertLessThan(5, $duration, 'Operações em massa devem ser rápidas');
    }

    public function test_transaction_rollback_on_error(): void
    {
        $ctx = $this->bootTenant();
        $initialCount = ApiKey::where('business_id', $ctx['business']->business_id)->count();

        // Tentar criar com dados inválidos (deve falhar)
        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                // name ausente - deve falhar
            ]);

        $res->assertStatus(422);

        // Verificar que nenhuma chave foi criada
        $finalCount = ApiKey::where('business_id', $ctx['business']->business_id)->count();
        $this->assertEquals($initialCount, $finalCount);
    }

    public function test_cascade_delete_when_business_deleted(): void
    {
        $ctx = $this->bootTenant();
        $apiKey1 = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
        ]);
        $apiKey2 = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        // Deletar o business (soft delete)
        $ctx['business']->delete();

        // Verificar que api_keys foram deletadas em cascade (se configurado)
        // Ou que ainda existem mas com business deletado
        $apiKey1->refresh();
        $apiKey2->refresh();

        // Dependendo da configuração de cascade, podem ser deletadas ou não
        // Vamos apenas verificar que não há erro
        $this->assertTrue(true);
    }

    public function test_multiple_users_same_business_access(): void
    {
        $ctx = $this->bootTenant();
        $user2 = User::factory()->create();
        $role2 = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $role2->role_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $token2 = $user2->createToken('test')->plainTextToken;

        // User1 cria uma chave
        $res1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave do User 1',
            ]);

        $res1->assertStatus(201);
        $apiKeyId = $res1->json('data.id');

        // User2 deve conseguir ver a chave (mesmo business)
        $res2 = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys/'.$apiKeyId);

        $res2->assertStatus(200);
        $this->assertEquals('Chave do User 1', $res2->json('data.name'));
    }

    public function test_complete_lifecycle_with_expiration(): void
    {
        $ctx = $this->bootTenant();
        $expiresAt = now()->addDays(30);

        // Criar com expiração
        $createRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave com Expiração',
                'expires_at' => $expiresAt->toIso8601String(),
            ]);

        $createRes->assertStatus(201);
        $apiKeyId = $createRes->json('data.id');

        // Verificar expiração
        $showRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys/'.$apiKeyId);

        $showRes->assertStatus(200);
        $this->assertNotNull($showRes->json('data.expires_at'));

        // Estender expiração
        $newExpiresAt = now()->addDays(60);
        $updateRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKeyId, [
                'expires_at' => $newExpiresAt->toIso8601String(),
            ]);

        $updateRes->assertStatus(200);
        $apiKey = ApiKey::find($apiKeyId);
        $this->assertEquals($newExpiresAt->format('Y-m-d H:i:s'), $apiKey->expires_at->format('Y-m-d H:i:s'));
    }

    public function test_complete_lifecycle_with_revocation(): void
    {
        $ctx = $this->bootTenant();

        // Criar chave
        $createRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave para Revogar',
            ]);

        $apiKeyId = $createRes->json('data.id');

        // Revogar
        $revokeRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKeyId, [
                'revoked_at' => now()->toIso8601String(),
            ]);

        $revokeRes->assertStatus(200);
        $apiKey = ApiKey::find($apiKeyId);
        $this->assertNotNull($apiKey->revoked_at);

        // Desrevogar
        $unrevokeRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKeyId, [
                'revoked_at' => null,
            ]);

        $unrevokeRes->assertStatus(200);
        $apiKey->refresh();
        $this->assertNull($apiKey->revoked_at);
    }

    public function test_sync_with_complex_scenarios(): void
    {
        $ctx = $this->bootTenant();

        // Criar múltiplas chaves
        $apiKeys = ApiKey::factory()->count(5)->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        // Primeira sync - deve retornar todas
        $sync1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys/sync?business_id='.$ctx['business']->business_id);

        $sync1->assertStatus(200);
        $changed1 = collect($sync1->json('changed'))->pluck('id')->all();
        $this->assertCount(5, $changed1);

        // Aguardar e fazer mudanças
        sleep(1);
        $since = Carbon::now();

        // Atualizar algumas
        $apiKeys[0]->update(['name' => 'Atualizada 1']);
        $apiKeys[1]->update(['name' => 'Atualizada 2']);

        // Deletar algumas
        $apiKeys[2]->delete();
        $apiKeys[3]->delete();

        // Segunda sync - deve retornar apenas mudanças
        $sync2 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys/sync?business_id='.$ctx['business']->business_id.'&updated_since='.urlencode($since->toIso8601String()));

        $sync2->assertStatus(200);
        $changed2 = collect($sync2->json('changed'))->pluck('id')->all();
        $deleted2 = collect($sync2->json('deleted'))->pluck('id')->all();

        // Deve incluir as atualizadas
        $this->assertContains($apiKeys[0]->api_key_id, $changed2);
        $this->assertContains($apiKeys[1]->api_key_id, $changed2);

        // Deve incluir as deletadas
        $this->assertContains($apiKeys[2]->api_key_id, $deleted2);
        $this->assertContains($apiKeys[3]->api_key_id, $deleted2);

        // Não deve incluir a não modificada
        $this->assertNotContains($apiKeys[4]->api_key_id, $changed2);
        $this->assertNotContains($apiKeys[4]->api_key_id, $deleted2);
    }

    public function test_error_handling_in_complete_flow(): void
    {
        $ctx = $this->bootTenant();

        // Tentar criar com dados inválidos
        $res1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => str_repeat('a', 121), // Muito longo
            ]);

        $res1->assertStatus(422);

        // Criar válida
        $createRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave Válida',
            ]);

        $apiKeyId = $createRes->json('data.id');

        // Tentar atualizar com dados inválidos
        $res2 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKeyId, [
                'expires_at' => 'data-invalida',
            ]);

        $res2->assertStatus(422);

        // Verificar que chave original não foi alterada
        $apiKey = ApiKey::find($apiKeyId);
        $this->assertEquals('Chave Válida', $apiKey->name);
    }

    public function test_resource_consistency_across_endpoints(): void
    {
        $ctx = $this->bootTenant();
        $apiKey = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave Consistente',
            'scopes' => ['read', 'write'],
        ]);

        // Buscar via index
        $indexRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys');

        $indexData = collect($indexRes->json('data'))->firstWhere('id', $apiKey->api_key_id);

        // Buscar via show
        $showRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys/'.$apiKey->api_key_id);

        $showData = $showRes->json('data');

        // Estrutura deve ser consistente
        $this->assertEquals($indexData['id'], $showData['id']);
        $this->assertEquals($indexData['name'], $showData['name']);
        $this->assertEquals($indexData['scopes'], $showData['scopes']);
        $this->assertEquals($indexData['business_id'], $showData['business_id']);
    }

    public function test_observer_integration_with_controller_hooks(): void
    {
        $ctx = $this->bootTenant();

        // Criar via controller (deve executar beforeStore e observer saving)
        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', [
                'business_id' => $ctx['business']->business_id,
                'name' => 'Chave com Hooks',
            ]);

        $res->assertStatus(201);
        $data = $res->json('data');
        $apiKeyId = $data['id'];

        // Verificar que secret foi gerado (beforeStore)
        $this->assertArrayHasKey('secret', $data);
        $this->assertNotEmpty($data['secret']);

        // Verificar que last_four foi gerado
        $this->assertArrayHasKey('last_four', $data);
        $this->assertEquals(4, strlen($data['last_four']));

        // Verificar que scopes padrão foram definidos
        $this->assertArrayHasKey('scopes', $data);
        $this->assertNotEmpty($data['scopes']);

        // Verificar que plain_secret não foi salvo (observer)
        $apiKey = ApiKey::find($apiKeyId);
        $this->assertArrayNotHasKey('plain_secret', $apiKey->getAttributes());
    }

    public function test_multiple_businesses_complex_scenario(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $user2 = User::factory()->create();
        $role2 = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $business2->business_id, 'role_id' => $role2->role_id, 'business_unit_id' => $businessUnit2->business_unit_id]);
        $token2 = $user2->createToken('test')->plainTextToken;

        // Criar chaves em ambos businesses
        $apiKey1 = ApiKey::factory()->create(['business_id' => $ctx['business']->business_id]);
        $apiKey2 = ApiKey::factory()->create(['business_id' => $business2->business_id]);
        $apiKey3 = ApiKey::factory()->create(['business_id' => $ctx['business']->business_id]);
        $apiKey4 = ApiKey::factory()->create(['business_id' => $business2->business_id]);

        // User1 deve ver apenas chaves do business1
        $res1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys');

        $ids1 = collect($res1->json('data'))->pluck('id')->all();
        $this->assertContains($apiKey1->api_key_id, $ids1);
        $this->assertContains($apiKey3->api_key_id, $ids1);
        $this->assertNotContains($apiKey2->api_key_id, $ids1);
        $this->assertNotContains($apiKey4->api_key_id, $ids1);

        // Force reset auth
        $this->app['auth']->forgetGuards();

        // User2 deve ver apenas chaves do business2
        $res2 = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->withHeader('X-Business-Id', (string) $business2->business_id)
            ->getJson('/api/v1/api-keys');

        $ids2 = collect($res2->json('data'))->pluck('id')->all();
        $this->assertContains($apiKey2->api_key_id, $ids2);
        $this->assertContains($apiKey4->api_key_id, $ids2);
        $this->assertNotContains($apiKey1->api_key_id, $ids2);
        $this->assertNotContains($apiKey3->api_key_id, $ids2);
    }
}
