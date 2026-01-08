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
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageModelRelationsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_service_package_belongs_to_business(): void
    {
        $model = new ServicePackage();
        $relation = $model->business();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertEquals('business_id', $relation->getForeignKeyName());
        $this->assertEquals('business_id', $relation->getOwnerKeyName());
    }

    public function test_service_package_belongs_to_business_unit(): void
    {
        $model = new ServicePackage();
        $relation = $model->businessUnit();

        $this->assertInstanceOf(BelongsTo::class, $relation);
        $this->assertEquals('business_unit_id', $relation->getForeignKeyName());
        $this->assertEquals('business_unit_id', $relation->getOwnerKeyName());
    }

    public function test_service_package_has_many_service_package_items(): void
    {
        $model = new ServicePackage();
        $relation = $model->servicePackageItems();

        $this->assertInstanceOf(HasMany::class, $relation);
        $this->assertEquals('service_package_id', $relation->getForeignKeyName());
        $this->assertEquals('service_package_id', $relation->getLocalKeyName());
    }

    public function test_service_package_belongs_to_many_services(): void
    {
        $model = new ServicePackage();
        $relation = $model->services();

        $this->assertInstanceOf(BelongsToMany::class, $relation);
        $this->assertEquals('service_package_items', $relation->getTable());
        $this->assertEquals('service_package_id', $relation->getForeignPivotKeyName());
        $this->assertEquals('service_id', $relation->getRelatedPivotKeyName());
    }

    public function test_service_package_can_load_business_relation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $package->load('business');

        $this->assertTrue($package->relationLoaded('business'));
        $this->assertInstanceOf(Business::class, $package->business);
        $this->assertEquals($business->business_id, $package->business->business_id);
    }

    public function test_service_package_can_load_business_unit_relation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $package->load('businessUnit');

        $this->assertTrue($package->relationLoaded('businessUnit'));
        $this->assertInstanceOf(BusinessUnit::class, $package->businessUnit);
        $this->assertEquals($businessUnit->business_unit_id, $package->businessUnit->business_unit_id);
    }

    public function test_service_package_can_load_service_package_items_relation(): void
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

        $this->assertTrue($package->relationLoaded('servicePackageItems'));
        $this->assertCount(3, $package->servicePackageItems);
        $this->assertInstanceOf(ServicePackageItem::class, $package->servicePackageItems->first());
    }

    public function test_service_package_can_load_services_relation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service1 = Service::factory()->create(['business_id' => $business->business_id]);
        $service2 = Service::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $package->services()->attach([$service1->service_id, $service2->service_id]);

        $package->load('services');

        $this->assertTrue($package->relationLoaded('services'));
        $this->assertCount(2, $package->services);
        $this->assertInstanceOf(Service::class, $package->services->first());
    }
}

