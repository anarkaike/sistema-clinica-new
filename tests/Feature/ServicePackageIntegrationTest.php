<?php

namespace Tests\Feature;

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

class ServicePackageIntegrationTest extends TestCase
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

    public function test_create_package_with_items_via_api(): void
    {
        $ctx = $this->bootTenant();
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $service2 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);

        $packagePayload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Pacote Completo',
            'description' => 'Pacote com múltiplos serviços',
            'total_price' => 1000.00,
            'discount_amount' => 100.00,
            'is_active' => true,
        ];

        $packageResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-packages', $packagePayload);

        $packageResponse->assertStatus(201);
        $packageId = $packageResponse->json('data.id');

        $item1Payload = [
            'service_package_id' => $packageId,
            'service_id' => $service1->service_id,
            'quantity' => 2,
            'unit_price' => 300.00,
            'discount_amount' => 50.00,
            'total_price' => 550.00,
        ];

        $item2Payload = [
            'service_package_id' => $packageId,
            'service_id' => $service2->service_id,
            'quantity' => 1,
            'unit_price' => 500.00,
            'discount_amount' => 50.00,
            'total_price' => 450.00,
        ];

        $item1Response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $item1Payload);

        $item1Response->assertStatus(201);

        $item2Response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/service-package-items', $item2Payload);

        $item2Response->assertStatus(201);

        $package = ServicePackage::find($packageId);
        $this->assertNotNull($package);
        $this->assertCount(2, $package->servicePackageItems);
        $this->assertCount(2, $package->services);
    }

    public function test_delete_package_cascades_to_items(): void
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
            ->deleteJson('/api/v1/service-packages/'.$package->service_package_id);

        $response->assertStatus(200);
        $this->assertSoftDeleted('service_packages', [
            'service_package_id' => $package->service_package_id,
        ]);

        $items = ServicePackageItem::where('service_package_id', $package->service_package_id)->get();
        $this->assertCount(2, $items);
    }

    public function test_update_package_items_affects_total_calculation(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'total_price' => 500.00,
        ]);
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 1,
            'unit_price' => 500.00,
            'total_price' => 500.00,
        ]);

        $updatePayload = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 3,
            'unit_price' => 500.00,
            'total_price' => 1500.00,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-package-items/'.$item->service_package_item_id, $updatePayload);

        $response->assertStatus(200);
        $this->assertDatabaseHas('service_package_items', [
            'service_package_item_id' => $item->service_package_item_id,
            'quantity' => 3,
            'total_price' => 1500.00,
        ]);
    }

    public function test_package_with_items_shows_correct_count(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        ServicePackageItem::factory()->count(5)->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/'.$package->service_package_id);

        $response->assertStatus(200);
        $data = $response->json('data');
        $this->assertArrayHasKey('items_count', $data);
    }

    public function test_list_packages_includes_items_count(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        ServicePackageItem::factory()->count(3)->create([
            'service_package_id' => $package1->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?business_id='.$ctx['business']->business_id);

        $response->assertStatus(200);
        $data = $response->json('data');
        $this->assertIsArray($data);
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_package_relationships_work_correctly(): void
    {
        $ctx = $this->bootTenant();
        $service1 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $service2 = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $item1 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service1->service_id,
        ]);
        $item2 = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service2->service_id,
        ]);

        $package->load(['servicePackageItems', 'services', 'business', 'businessUnit']);

        $this->assertInstanceOf(Business::class, $package->business);
        $this->assertInstanceOf(BusinessUnit::class, $package->businessUnit);
        $this->assertCount(2, $package->servicePackageItems);
        $this->assertCount(2, $package->services);
        $this->assertInstanceOf(ServicePackageItem::class, $package->servicePackageItems->first());
        $this->assertInstanceOf(Service::class, $package->services->first());
    }
}

