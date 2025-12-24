<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BusinessRelationsTest extends TestCase
{
    use RefreshDatabase;

    public function test_business_has_many_business_units(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(3)->create(['business_id' => $business->business_id]);

        $units = $business->businessUnits;

        $this->assertCount(3, $units);
        foreach ($units as $unit) {
            $this->assertEquals($business->business_id, $unit->business_id);
        }
    }

    public function test_business_belongs_to_market_vertical(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $marketVertical = $business->marketVertical;

        $this->assertInstanceOf(MarketVertical::class, $marketVertical);
        $this->assertEquals($mv->market_vertical_id, $marketVertical->market_vertical_id);
    }

    public function test_business_belongs_to_plan(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $planModel = $business->plan;

        $this->assertInstanceOf(Plan::class, $planModel);
        $this->assertEquals($plan->plan_id, $planModel->plan_id);
    }

    public function test_business_plan_can_be_null(): void
    {
        $mv = MarketVertical::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => null]);

        $this->assertNull($business->plan);
    }

    public function test_business_units_are_excluded_when_business_is_deleted(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $business->delete();

        $this->assertSoftDeleted('businesses', ['business_id' => $business->business_id]);
        $this->assertDatabaseHas('business_units', ['business_unit_id' => $unit->business_unit_id]);
    }

    public function test_business_units_relationship_with_eager_loading(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(3)->create(['business_id' => $business->business_id]);

        $business = Business::with('businessUnits')->find($business->business_id);

        $this->assertTrue($business->relationLoaded('businessUnits'));
        $this->assertCount(3, $business->businessUnits);
    }
}
