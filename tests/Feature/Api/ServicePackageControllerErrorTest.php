<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ServicePackage;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageControllerErrorTest extends TestCase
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

    public function test_store_returns_422_with_invalid_data(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => 'invalid',
            'name' => '',
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['business_id', 'business_unit_id', 'name', 'total_price', 'discount_amount', 'is_active']);
    }

    public function test_store_returns_422_with_missing_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $payload = [];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages', $payload);

        $response->assertStatus(422);
    }

    public function test_update_returns_404_for_nonexistent_package(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Pacote Atualizado',
            'total_price' => 600.00,
            'discount_amount' => 60.00,
            'is_active' => false,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-packages/99999', $payload);

        $response->assertStatus(404);
    }

    public function test_update_returns_422_with_invalid_data(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'business_id' => 'invalid',
            'name' => '',
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-packages/'.$package->service_package_id, $payload);

        $response->assertStatus(422);
    }

    public function test_show_returns_404_for_nonexistent_package(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/99999');

        $response->assertStatus(404);
    }

    public function test_delete_returns_404_for_nonexistent_package(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/service-packages/99999');

        $response->assertStatus(404);
    }

    public function test_store_returns_422_with_invalid_business_id(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => 99999,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['business_id']);
    }

    public function test_store_returns_422_with_invalid_business_unit_id(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => 99999,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['business_unit_id']);
    }

    public function test_sync_returns_422_with_invalid_business_id(): void
    {
        $ctx = $this->bootTenant();

        $params = http_build_query([
            'business_id' => 'invalid',
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/sync?'.$params);

        $response->assertStatus(422);
    }

    public function test_sync_returns_422_with_missing_business_id(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/sync');

        $response->assertStatus(422);
    }

    public function test_sync_returns_422_with_invalid_updated_since(): void
    {
        $ctx = $this->bootTenant();

        $params = http_build_query([
            'business_id' => $ctx['business']->business_id,
            'updated_since' => 'invalid-date',
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/sync?'.$params);

        $response->assertStatus(422);
    }

    public function test_sync_returns_422_with_invalid_exclude_ids(): void
    {
        $ctx = $this->bootTenant();

        $params = http_build_query([
            'business_id' => $ctx['business']->business_id,
            'exclude_ids' => 'not-an-array',
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/sync?'.$params);

        $response->assertStatus(422);
    }
}
