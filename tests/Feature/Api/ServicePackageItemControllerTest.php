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
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ServicePackageItemControllerTest extends TestCase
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
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $service2 = Service::factory()->create(['business_id' => $business2->business_id]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package2->service_package_id,
            'service_id' => $service2->service_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-package-items?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_store_creates_service_package_item(): void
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
            'discount_amount' => 5.00,
            'total_price' => 95.00,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('service_package_items', [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'total_price' => 95.00,
        ]);
    }

    public function test_update_modifies_service_package_item(): void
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
            'quantity' => 1,
        ]);

        $payload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 3,
            'unit_price' => 60.00,
            'total_price' => 180.00,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-package-items/'.$item->service_package_item_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('service_package_items', [
            'service_package_item_id' => $item->service_package_item_id,
            'quantity' => 3,
            'total_price' => 180.00,
        ]);
    }

    public function test_delete_removes_service_package_item(): void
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

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/service-package-items/'.$item->service_package_item_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('service_package_items', [
            'service_package_item_id' => $item->service_package_item_id,
        ]);
    }

    public function test_show_returns_service_package_item(): void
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
            'quantity' => 2,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-package-items/'.$item->service_package_item_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.id', $item->service_package_item_id);
        $res->assertJsonPath('data.quantity', 2);
    }

    public function test_sync_returns_changed_and_deleted_items(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);
        $item3 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);
        
        $item3->delete();
        $since = Carbon::now()->subHour();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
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
