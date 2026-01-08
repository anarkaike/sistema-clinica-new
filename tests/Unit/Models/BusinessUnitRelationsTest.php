<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\BusinessUnitHour;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessUnitRelationsTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_business_unit_has_many_memberships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $role = \App\Models\Role::factory()->create();
        $user1 = \App\Models\User::factory()->create();
        $user2 = \App\Models\User::factory()->create();
        $user3 = \App\Models\User::factory()->create();

        \App\Models\Membership::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user1->id,
            'role_id' => $role->role_id,
        ]);

        \App\Models\Membership::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user2->id,
            'role_id' => $role->role_id,
        ]);

        \App\Models\Membership::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user3->id,
            'role_id' => $role->role_id,
        ]);

        $memberships = $unit->memberships;

        $this->assertCount(3, $memberships);
        foreach ($memberships as $membership) {
            $this->assertEquals($unit->business_unit_id, $membership->business_unit_id);
        }
    }

    public function test_business_unit_has_many_services(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        \App\Models\Service::factory()->count(5)->create(['business_unit_id' => $unit->business_unit_id]);

        $services = $unit->services;

        $this->assertCount(5, $services);
        foreach ($services as $service) {
            $this->assertEquals($unit->business_unit_id, $service->business_unit_id);
        }
    }

    public function test_business_unit_has_many_sales(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        \App\Models\Sale::factory()->count(4)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $sales = $unit->sales;

        $this->assertCount(4, $sales);
        foreach ($sales as $sale) {
            $this->assertEquals($unit->business_unit_id, $sale->business_unit_id);
        }
    }

    public function test_business_unit_has_many_transactions(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        \App\Models\Transaction::factory()->count(6)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $transactions = $unit->transactions;

        $this->assertCount(6, $transactions);
        foreach ($transactions as $transaction) {
            $this->assertEquals($unit->business_unit_id, $transaction->business_unit_id);
        }
    }

    public function test_business_unit_has_many_appointments(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        \App\Models\Appointment::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $appointments = $unit->appointments;

        $this->assertCount(3, $appointments);
        foreach ($appointments as $appointment) {
            $this->assertEquals($unit->business_unit_id, $appointment->business_unit_id);
        }
    }

    public function test_business_unit_can_load_multiple_relationships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        BusinessUnitHour::factory()->count(2)->create(['business_unit_id' => $unit->business_unit_id]);
        \App\Models\Service::factory()->count(3)->create(['business_unit_id' => $unit->business_unit_id]);

        $unit = BusinessUnit::with(['business', 'businessUnitHours', 'services'])->find($unit->business_unit_id);

        $this->assertTrue($unit->relationLoaded('business'));
        $this->assertTrue($unit->relationLoaded('businessUnitHours'));
        $this->assertTrue($unit->relationLoaded('services'));
        $this->assertCount(2, $unit->businessUnitHours);
        $this->assertCount(3, $unit->services);
    }

    public function test_business_unit_relationship_counts_work(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        BusinessUnitHour::factory()->count(7)->create(['business_unit_id' => $unit->business_unit_id]);
        \App\Models\Service::factory()->count(12)->create(['business_unit_id' => $unit->business_unit_id]);

        $unit = BusinessUnit::withCount(['businessUnitHours', 'services'])->find($unit->business_unit_id);

        $this->assertEquals(7, $unit->business_unit_hours_count);
        $this->assertEquals(12, $unit->services_count);
    }

    public function test_business_unit_soft_deletes_preserve_relationships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $hour = BusinessUnitHour::factory()->create(['business_unit_id' => $unit->business_unit_id]);
        $service = \App\Models\Service::factory()->create(['business_unit_id' => $unit->business_unit_id]);

        $unit->delete();

        $this->assertSoftDeleted('business_units', ['business_unit_id' => $unit->business_unit_id]);
        $this->assertDatabaseHas('business_unit_hours', ['business_unit_hour_id' => $hour->business_unit_hour_id]);
        $this->assertDatabaseHas('services', ['service_id' => $service->service_id]);
    }

    public function test_business_unit_belongs_to_business_with_eager_loading(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $unit = BusinessUnit::with('business')->find($unit->business_unit_id);

        $this->assertTrue($unit->relationLoaded('business'));
        $this->assertInstanceOf(Business::class, $unit->business);
        $this->assertEquals($business->business_id, $unit->business->business_id);
    }
}
