<?php

namespace Tests\Unit\Resources;

use App\Http\Resources\ServicePackageResource;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageResourceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_resource_returns_correct_structure(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
            'description' => 'Descrição do pacote',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertIsArray($array);
        $this->assertArrayHasKey('id', $array);
        $this->assertArrayHasKey('business_id', $array);
        $this->assertArrayHasKey('business_unit_id', $array);
        $this->assertArrayHasKey('name', $array);
        $this->assertArrayHasKey('description', $array);
        $this->assertArrayHasKey('total_price', $array);
        $this->assertArrayHasKey('discount_amount', $array);
        $this->assertArrayHasKey('is_active', $array);
        $this->assertArrayHasKey('items_count', $array);
        $this->assertArrayHasKey('created_at', $array);
        $this->assertArrayHasKey('updated_at', $array);
        $this->assertArrayHasKey('deleted_at', $array);
    }

    public function test_resource_maps_service_package_id_to_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertEquals($package->service_package_id, $array['id']);
    }

    public function test_resource_casts_total_price_to_float(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'total_price' => 500.50,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertIsFloat($array['total_price']);
        $this->assertEquals(500.50, $array['total_price']);
    }

    public function test_resource_casts_discount_amount_to_float(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'discount_amount' => 25.75,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertIsFloat($array['discount_amount']);
        $this->assertEquals(25.75, $array['discount_amount']);
    }

    public function test_resource_casts_is_active_to_boolean(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'is_active' => false,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertIsBool($array['is_active']);
        $this->assertFalse($array['is_active']);
    }

    public function test_resource_includes_items_count_when_relation_loaded(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        ServicePackageItem::factory()->count(3)->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $package->load('servicePackageItems');
        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertEquals(3, $array['items_count']);
    }

    public function test_resource_returns_null_items_count_when_relation_not_loaded(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertNull($array['items_count']);
    }

    public function test_resource_handles_null_description(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'description' => null,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertNull($array['description']);
    }

    public function test_resource_formats_timestamps_as_iso(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertNotNull($array['created_at']);
        $this->assertNotNull($array['updated_at']);
        $this->assertIsString($array['created_at']);
        $this->assertIsString($array['updated_at']);
    }

    public function test_resource_handles_null_deleted_at(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertNull($array['deleted_at']);
    }

    public function test_resource_handles_deleted_at_when_soft_deleted(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        $package->delete();

        $package->refresh();
        $resource = new ServicePackageResource($package);
        $array = $resource->toArray(request());

        $this->assertNotNull($array['deleted_at']);
        $this->assertIsString($array['deleted_at']);
    }
}
