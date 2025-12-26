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

class ServicePackageItemSyncDetailedTest extends TestCase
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

    public function test_sync_returns_only_changed_items_after_since(): void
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
            'updated_at' => Carbon::now()->subHour(),
        ]);
        sleep(1);
        $since = Carbon::now();
        sleep(1);
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($item2->service_package_item_id, $ids);
        $this->assertNotContains($item1->service_package_item_id, $ids);
    }

    public function test_sync_returns_deleted_items_after_since(): void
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
        $since = Carbon::now();
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);
        $item2->delete();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $response->assertStatus(200);
        $deleted = $response->json('deleted');
        $ids = collect($deleted)->pluck('id')->all();
        $this->assertContains($item2->service_package_item_id, $ids);
        $this->assertNotContains($item1->service_package_item_id, $ids);
    }

    public function test_sync_returns_all_items_when_no_since(): void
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

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($item1->service_package_item_id, $ids);
        $this->assertContains($item2->service_package_item_id, $ids);
    }

    public function test_sync_excludes_specified_ids(): void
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

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
                'business_id' => $ctx['business']->business_id,
                'exclude_ids' => [$item1->service_package_item_id, $item2->service_package_item_id],
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertNotContains($item1->service_package_item_id, $ids);
        $this->assertNotContains($item2->service_package_item_id, $ids);
        $this->assertContains($item3->service_package_item_id, $ids);
    }

    public function test_sync_includes_server_time(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $response->assertStatus(200);
        $data = $response->json();
        $this->assertArrayHasKey('serverTime', $data);
        $this->assertNotNull($data['serverTime']);
    }

    public function test_sync_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $service2 = Service::factory()->create(['business_id' => $business2->business_id]);
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);
        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $package1->service_package_id,
            'service_id' => $service1->service_id,
        ]);
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package2->service_package_id,
            'service_id' => $service2->service_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($item1->service_package_item_id, $ids);
        $this->assertNotContains($item2->service_package_item_id, $ids);
    }

    public function test_sync_handles_updated_items(): void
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

        sleep(1);
        $since = Carbon::now();
        sleep(1);

        $item->update(['quantity' => 5]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $response->assertStatus(200);
        $data = $response->json('changed');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($item->service_package_item_id, $ids);
    }
}





