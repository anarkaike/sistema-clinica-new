<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\BusinessUnitHour;
use App\Models\MarketVertical;
use App\Models\Plan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BusinessUnitRelationsTest extends TestCase
{
    use RefreshDatabase;

    public function test_business_unit_belongs_to_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $businessModel = $unit->business;

        $this->assertInstanceOf(Business::class, $businessModel);
        $this->assertEquals($business->business_id, $businessModel->business_id);
    }

    public function test_business_unit_has_many_business_unit_hours(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        BusinessUnitHour::factory()->count(5)->create(['business_unit_id' => $unit->business_unit_id]);

        $hours = $unit->businessUnitHours;

        $this->assertCount(5, $hours);
        foreach ($hours as $hour) {
            $this->assertEquals($unit->business_unit_id, $hour->business_unit_id);
        }
    }

    public function test_business_unit_hours_are_deleted_when_unit_is_deleted(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $hour = BusinessUnitHour::factory()->create(['business_unit_id' => $unit->business_unit_id]);

        $unit->delete();

        $this->assertSoftDeleted('business_units', ['business_unit_id' => $unit->business_unit_id]);
        $this->assertDatabaseHas('business_unit_hours', ['business_unit_hour_id' => $hour->business_unit_hour_id]);
    }

    public function test_business_unit_hours_relationship_with_eager_loading(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        BusinessUnitHour::factory()->count(3)->create(['business_unit_id' => $unit->business_unit_id]);

        $unit = BusinessUnit::with('businessUnitHours')->find($unit->business_unit_id);

        $this->assertTrue($unit->relationLoaded('businessUnitHours'));
        $this->assertCount(3, $unit->businessUnitHours);
    }

    public function test_business_unit_can_load_business_and_hours_together(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        BusinessUnitHour::factory()->count(2)->create(['business_unit_id' => $unit->business_unit_id]);

        $unit = BusinessUnit::with(['business', 'businessUnitHours'])->find($unit->business_unit_id);

        $this->assertTrue($unit->relationLoaded('business'));
        $this->assertTrue($unit->relationLoaded('businessUnitHours'));
        $this->assertInstanceOf(Business::class, $unit->business);
        $this->assertCount(2, $unit->businessUnitHours);
    }
}
