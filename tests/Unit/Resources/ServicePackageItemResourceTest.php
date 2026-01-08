<?php

namespace Tests\Unit\Resources;

use App\Http\Resources\ServicePackageItemResource;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageItemResourceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_resource_returns_correct_structure(): void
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
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'discount_amount' => 5.00,
            'total_price' => 95.00,
        ]);

        $resource = new ServicePackageItemResource($item);
        $array = $resource->toArray(request());

        $this->assertIsArray($array);
        $this->assertArrayHasKey('id', $array);
        $this->assertArrayHasKey('service_package_id', $array);
        $this->assertArrayHasKey('service_id', $array);
        $this->assertArrayHasKey('quantity', $array);
        $this->assertArrayHasKey('unit_price', $array);
        $this->assertArrayHasKey('discount_amount', $array);
        $this->assertArrayHasKey('total_price', $array);
        $this->assertArrayHasKey('created_at', $array);
        $this->assertArrayHasKey('updated_at', $array);
        $this->assertArrayHasKey('deleted_at', $array);
    }

    public function test_resource_maps_service_package_item_id_to_id(): void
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
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $resource = new ServicePackageItemResource($item);
        $array = $resource->toArray(request());

        $this->assertEquals($item->service_package_item_id, $array['id']);
    }

    public function test_resource_casts_prices_to_float(): void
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
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'unit_price' => 100.50,
            'discount_amount' => 10.25,
            'total_price' => 90.25,
        ]);

        $resource = new ServicePackageItemResource($item);
        $array = $resource->toArray(request());

        $this->assertIsNumeric($array['unit_price']);
        $this->assertIsNumeric($array['discount_amount']);
        $this->assertIsNumeric($array['total_price']);
        $this->assertEquals(100.50, (float) $array['unit_price']);
        $this->assertEquals(10.25, (float) $array['discount_amount']);
        $this->assertEquals(90.25, (float) $array['total_price']);
    }

    public function test_resource_includes_quantity(): void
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
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 5,
        ]);

        $resource = new ServicePackageItemResource($item);
        $array = $resource->toArray(request());

        $this->assertEquals(5, $array['quantity']);
    }

    public function test_resource_formats_timestamps_as_iso(): void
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
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $resource = new ServicePackageItemResource($item);
        $array = $resource->toArray(request());

        $this->assertNotNull($array['created_at']);
        $this->assertNotNull($array['updated_at']);
        $this->assertIsString($array['created_at']);
        $this->assertIsString($array['updated_at']);
    }
}
