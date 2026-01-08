<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageItemModelRelationsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_service_package_item_belongs_to_service_package(): void
    {
        $model = new ServicePackageItem;
        $relation = $model->servicePackage();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertEquals('service_package_id', $relation->getForeignKeyName());
        $this->assertEquals('service_package_id', $relation->getOwnerKeyName());
    }

    public function test_service_package_item_belongs_to_service(): void
    {
        $model = new ServicePackageItem;
        $relation = $model->service();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertEquals('service_id', $relation->getForeignKeyName());
        $this->assertEquals('service_id', $relation->getOwnerKeyName());
    }

    public function test_service_package_item_can_load_service_package_relation(): void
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

        $item->load('servicePackage');

        $this->assertTrue($item->relationLoaded('servicePackage'));
        $this->assertInstanceOf(ServicePackage::class, $item->servicePackage);
        $this->assertEquals($package->service_package_id, $item->servicePackage->service_package_id);
    }

    public function test_service_package_item_can_load_service_relation(): void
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

        $item->load('service');

        $this->assertTrue($item->relationLoaded('service'));
        $this->assertInstanceOf(Service::class, $item->service);
        $this->assertEquals($service->service_id, $item->service->service_id);
    }

    public function test_service_package_item_can_eager_load_both_relations(): void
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

        $item = ServicePackageItem::with(['servicePackage', 'service'])->find($item->service_package_item_id);

        $this->assertTrue($item->relationLoaded('servicePackage'));
        $this->assertTrue($item->relationLoaded('service'));
        $this->assertInstanceOf(ServicePackage::class, $item->servicePackage);
        $this->assertInstanceOf(Service::class, $item->service);
    }

    public function test_service_package_item_returns_correct_service_package(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Pacote Teste',
        ]);
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $this->assertEquals($package->service_package_id, $item->servicePackage->service_package_id);
        $this->assertEquals('Pacote Teste', $item->servicePackage->name);
    }

    public function test_service_package_item_returns_correct_service(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Serviço Teste',
        ]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        $item = ServicePackageItem::factory()->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        $this->assertEquals($service->service_id, $item->service->service_id);
        $this->assertEquals('Serviço Teste', $item->service->name);
    }
}




