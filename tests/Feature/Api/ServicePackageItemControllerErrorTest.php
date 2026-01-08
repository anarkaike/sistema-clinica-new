<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageItemControllerErrorTest extends TestCase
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
            'service_package_id' => 'invalid',
            'service_id' => 'invalid',
            'quantity' => 'invalid',
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['service_package_id', 'service_id', 'quantity', 'unit_price', 'total_price']);
    }

    public function test_store_returns_422_with_missing_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $payload = [];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(422);
    }

    public function test_store_returns_422_with_nonexistent_service_package_id(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);

        $payload = [
            'service_package_id' => 99999,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['service_package_id']);
    }

    public function test_store_returns_422_with_nonexistent_service_id(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => 99999,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['service_id']);
    }

    public function test_store_returns_422_with_negative_quantity(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => -1,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['quantity']);
    }

    public function test_store_returns_422_with_negative_prices(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => -50.00,
            'total_price' => -100.00,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['unit_price', 'total_price']);
    }

    public function test_update_returns_404_for_nonexistent_item(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 3,
            'unit_price' => 60.00,
            'total_price' => 180.00,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-package-items/99999', $payload);

        $response->assertStatus(404);
    }

    public function test_update_returns_422_with_invalid_data(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $payload = [
            'service_package_id' => 'invalid',
            'quantity' => 'invalid',
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-package-items/'.$item->service_package_item_id, $payload);

        $response->assertStatus(422);
    }

    public function test_show_returns_404_for_nonexistent_item(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-package-items/99999');

        $response->assertStatus(404);
    }

    public function test_delete_returns_404_for_nonexistent_item(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/service-package-items/99999');

        $response->assertStatus(404);
    }

    public function test_store_returns_401_without_authentication(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $response = $this->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(401);
    }

    public function test_store_succeeds_without_business_id_header_if_inferred(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/service-package-items', $payload);

        $response->assertStatus(201);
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
            ->getJson('/api/v1/service-package-items/sync?'.$params);

        $response->assertStatus(422);
    }

    public function test_sync_returns_422_with_missing_business_id(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-package-items/sync');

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
            ->getJson('/api/v1/service-package-items/sync?'.$params);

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
            ->getJson('/api/v1/service-package-items/sync?'.$params);

        $response->assertStatus(422);
    }
}




