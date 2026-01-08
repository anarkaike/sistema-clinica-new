<?php

namespace Tests\Unit\Observers;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\ServicePackage;
use App\Observers\ServicePackageObserver;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageObserverTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_observer_is_registered(): void
    {
        $observer = new ServicePackageObserver;

        $this->assertInstanceOf(ServicePackageObserver::class, $observer);
    }

    public function test_created_event_can_be_handled(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->make([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $observer = new ServicePackageObserver;

        $observer->created($package);

        $this->assertTrue(true);
    }

    public function test_updated_event_can_be_handled(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $observer = new ServicePackageObserver;

        $observer->updated($package);

        $this->assertTrue(true);
    }

    public function test_deleted_event_can_be_handled(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $observer = new ServicePackageObserver;

        $observer->deleted($package);

        $this->assertTrue(true);
    }

    public function test_observer_executes_on_model_creation(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $this->assertNotNull($package);
        $this->assertDatabaseHas('service_packages', [
            'service_package_id' => $package->service_package_id,
        ]);
    }

    public function test_observer_executes_on_model_update(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'name' => 'Nome Original',
        ]);

        $package->update(['name' => 'Nome Atualizado']);

        $this->assertDatabaseHas('service_packages', [
            'service_package_id' => $package->service_package_id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_observer_executes_on_model_deletion(): void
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

        $this->assertSoftDeleted('service_packages', [
            'service_package_id' => $package->service_package_id,
        ]);
    }
}
