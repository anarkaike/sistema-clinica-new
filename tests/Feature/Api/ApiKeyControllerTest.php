<?php

namespace Tests\Feature\Api;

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

class ApiKeyControllerTest extends TestCase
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

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $apiKey1 = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave 1',
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $apiKey2 = ApiKey::factory()->create(['business_id' => $business2->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_index_supports_search(): void
    {
        $ctx = $this->bootTenant();
        $apiKey1 = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave de Produção',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys?search=Produção');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_store_creates_api_key(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'name' => 'Nova Chave API',
            'secret_hash' => hash('sha256', 'secret-key'),
            'last_four' => '1234',
            'scopes' => ['read', 'write'],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('api_keys', [
            'business_id' => $ctx['business']->business_id,
            'name' => 'Nova Chave API',
        ]);
    }

    public function test_update_modifies_api_key(): void
    {
        $ctx = $this->bootTenant();
        $apiKey = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave Original',
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave Atualizada',
            'scopes' => ['read'],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/api-keys/'.$apiKey->api_key_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
            'name' => 'Chave Atualizada',
        ]);
    }

    public function test_delete_removes_api_key(): void
    {
        $ctx = $this->bootTenant();
        $apiKey = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/api-keys/'.$apiKey->api_key_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('api_keys', [
            'api_key_id' => $apiKey->api_key_id,
        ]);
    }

    public function test_show_returns_api_key(): void
    {
        $ctx = $this->bootTenant();
        $apiKey = ApiKey::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Chave para Visualizar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/api-keys/'.$apiKey->api_key_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.api_key_id', $apiKey->api_key_id);
        $res->assertJsonPath('data.name', 'Chave para Visualizar');
    }

    public function test_sync_returns_changed_and_deleted_api_keys(): void
    {
        $ctx = $this->bootTenant();
        $apiKey1 = ApiKey::factory()->create(['business_id' => $ctx['business']->business_id]);
        $apiKey2 = ApiKey::factory()->create(['business_id' => $ctx['business']->business_id]);
        $apiKey3 = ApiKey::factory()->create(['business_id' => $ctx['business']->business_id]);
        
        $apiKey3->delete();
        $since = Carbon::now()->subHour();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/api-keys/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertArrayHasKey('changed', $data);
        $this->assertArrayHasKey('deleted', $data);
        $this->assertArrayHasKey('serverTime', $data);
    }
}
