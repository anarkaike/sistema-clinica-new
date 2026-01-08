<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessUnitScopesTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_scope_for_business_filters_by_business_id(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        BusinessUnit::factory()->count(3)->create(['business_id' => $business1->business_id]);
        BusinessUnit::factory()->count(2)->create(['business_id' => $business2->business_id]);

        $result = BusinessUnit::forBusiness($business1->business_id)->get();

        $this->assertCount(3, $result);
        foreach ($result as $unit) {
            $this->assertEquals($business1->business_id, $unit->business_id);
        }
    }

    public function test_scope_changed_since_filters_by_updated_at(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $oldUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subDays(2),
        ]);

        $newUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subHour(),
        ]);

        $since = now()->subDay();
        $result = BusinessUnit::changedSince($since)->get();

        $this->assertTrue($result->contains('business_unit_id', $newUnit->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $oldUnit->business_unit_id));
    }

    public function test_scope_changed_since_returns_all_when_null(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(5)->create(['business_id' => $business->business_id]);

        $result = BusinessUnit::changedSince(null)->get();

        $this->assertGreaterThanOrEqual(5, $result->count());
    }

    public function test_scope_exclude_ids_filters_out_specified_ids(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $unit1 = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $unit3 = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $result = BusinessUnit::excludeIds([$unit1->business_unit_id, $unit2->business_unit_id])->get();

        $this->assertFalse($result->contains('business_unit_id', $unit1->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $unit2->business_unit_id));
        $this->assertTrue($result->contains('business_unit_id', $unit3->business_unit_id));
    }

    public function test_scope_exclude_ids_returns_all_when_empty_array(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(5)->create(['business_id' => $business->business_id]);

        $result = BusinessUnit::excludeIds([])->get();

        $this->assertGreaterThanOrEqual(5, $result->count());
    }

    public function test_scope_only_deleted_returns_only_soft_deleted(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $activeUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $deletedUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $deletedUnit->delete();

        $result = BusinessUnit::onlyDeleted()->get();

        $this->assertTrue($result->contains('business_unit_id', $deletedUnit->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $activeUnit->business_unit_id));
    }

    public function test_scope_for_business_filters_correctly(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(2)->create(['business_id' => $business->business_id]);

        $result = BusinessUnit::forBusiness($business->business_id)->get();

        $this->assertCount(2, $result);
        foreach ($result as $unit) {
            $this->assertEquals($business->business_id, $unit->business_id);
        }
    }

    public function test_scopes_can_be_combined(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $unit1 = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subHour(),
        ]);

        $unit2 = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subDays(2),
        ]);

        $unit3 = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subHour(),
        ]);

        $since = now()->subDay();
        $result = BusinessUnit::forBusiness($business->business_id)
            ->changedSince($since)
            ->excludeIds([$unit1->business_unit_id])
            ->get();

        $this->assertFalse($result->contains('business_unit_id', $unit1->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $unit2->business_unit_id));
        $this->assertTrue($result->contains('business_unit_id', $unit3->business_unit_id));
    }

    public function test_scope_changed_since_handles_carbon_instances(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $oldUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subDays(3),
        ]);

        $newUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subHour(),
        ]);

        $since = \Carbon\Carbon::now()->subDay();
        $result = BusinessUnit::changedSince($since)->get();

        $this->assertTrue($result->contains('business_unit_id', $newUnit->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $oldUnit->business_unit_id));
    }

    public function test_scope_changed_since_handles_string_dates(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $oldUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subDays(2),
        ]);

        $newUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subHour(),
        ]);

        $since = now()->subDay()->toDateTimeString();
        $result = BusinessUnit::changedSince($since)->get();

        $this->assertTrue($result->contains('business_unit_id', $newUnit->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $oldUnit->business_unit_id));
    }

    public function test_scope_exclude_ids_handles_large_arrays(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $units = BusinessUnit::factory()->count(20)->create(['business_id' => $business->business_id]);
        $excludeIds = $units->take(15)->pluck('business_unit_id')->toArray();

        $result = BusinessUnit::excludeIds($excludeIds)->get();

        $this->assertGreaterThanOrEqual(5, $result->count());
        foreach ($excludeIds as $excludedId) {
            $this->assertFalse($result->contains('business_unit_id', $excludedId));
        }
    }

    public function test_scope_exclude_ids_handles_duplicate_ids(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $unit1 = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $unit3 = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $result = BusinessUnit::excludeIds([$unit1->business_unit_id, $unit1->business_unit_id, $unit2->business_unit_id])->get();

        $this->assertFalse($result->contains('business_unit_id', $unit1->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $unit2->business_unit_id));
        $this->assertTrue($result->contains('business_unit_id', $unit3->business_unit_id));
    }

    public function test_scope_only_deleted_with_for_business(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $unit1 = BusinessUnit::factory()->create(['business_id' => $business1->business_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $unit1->delete();
        $unit2->delete();

        $result = BusinessUnit::forBusiness($business1->business_id)->onlyDeleted()->get();

        $this->assertTrue($result->contains('business_unit_id', $unit1->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $unit2->business_unit_id));
    }

    public function test_scope_changed_since_with_exact_timestamp(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $exactTime = now()->subHour();
        $unit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => $exactTime,
        ]);

        $result = BusinessUnit::changedSince($exactTime)->get();

        $this->assertTrue($result->contains('business_unit_id', $unit->business_unit_id));
    }

    public function test_scope_changed_since_with_future_date(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(5)->create(['business_id' => $business->business_id]);

        $futureDate = now()->addDay();
        $result = BusinessUnit::changedSince($futureDate)->get();

        $this->assertCount(0, $result);
    }

    public function test_all_scopes_combined_complex_query(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $unit1 = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subHour(),
        ]);
        $unit2 = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subDays(3),
        ]);
        $unit3 = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'updated_at' => now()->subHour(),
        ]);
        $unit3->delete();

        $since = now()->subDay();
        $result = BusinessUnit::forBusiness($business->business_id)
            ->changedSince($since)
            ->excludeIds([$unit1->business_unit_id])
            ->onlyDeleted()
            ->get();

        $this->assertTrue($result->contains('business_unit_id', $unit3->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $unit1->business_unit_id));
        $this->assertFalse($result->contains('business_unit_id', $unit2->business_unit_id));
    }
}
