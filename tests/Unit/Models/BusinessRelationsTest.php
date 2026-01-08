<?php

namespace Tests\Unit\Models;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessRelationsTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_business_has_many_memberships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = \App\Models\Role::factory()->create();
        // Criar 3 usuários diferentes para evitar violação de constraint única
        $user1 = \App\Models\User::factory()->create();
        $user2 = \App\Models\User::factory()->create();
        $user3 = \App\Models\User::factory()->create();
        \App\Models\Membership::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user1->id,
            'role_id' => $role->role_id,
        ]);
        \App\Models\Membership::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user2->id,
            'role_id' => $role->role_id,
        ]);
        \App\Models\Membership::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user3->id,
            'role_id' => $role->role_id,
        ]);

        $memberships = $business->memberships;

        $this->assertCount(3, $memberships);
        foreach ($memberships as $membership) {
            $this->assertEquals($business->business_id, $membership->business_id);
        }
    }

    public function test_business_has_many_api_keys(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        \App\Models\ApiKey::factory()->count(2)->create(['business_id' => $business->business_id]);

        $apiKeys = $business->apiKeys;

        $this->assertCount(2, $apiKeys);
        foreach ($apiKeys as $apiKey) {
            $this->assertEquals($business->business_id, $apiKey->business_id);
        }
    }

    public function test_business_has_many_services(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        \App\Models\Service::factory()->count(5)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $services = $business->services;

        $this->assertCount(5, $services);
        foreach ($services as $service) {
            $this->assertEquals($business->business_id, $service->business_id);
        }
    }

    public function test_business_has_many_sales(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $userPatient = \App\Models\UserPatient::factory()->create();
        \App\Models\Sale::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $sales = $business->sales;

        $this->assertCount(3, $sales);
        foreach ($sales as $sale) {
            $this->assertEquals($business->business_id, $sale->business_id);
        }
    }

    public function test_business_has_many_transactions(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $userPatient = \App\Models\UserPatient::factory()->create();
        $sale = \App\Models\Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        \App\Models\Transaction::factory()->count(4)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $transactions = $business->transactions;

        $this->assertCount(4, $transactions);
        foreach ($transactions as $transaction) {
            $this->assertEquals($business->business_id, $transaction->business_id);
        }
    }

    public function test_business_has_many_appointments(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = \App\Models\Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);
        $user = \App\Models\User::factory()->create();
        $userPatient = \App\Models\UserPatient::factory()->create();
        \App\Models\Appointment::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'service_id' => $service->service_id,
            'user_id' => $user->id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $appointments = $business->appointments;

        $this->assertCount(3, $appointments);
        foreach ($appointments as $appointment) {
            $this->assertEquals($business->business_id, $appointment->business_id);
        }
    }

    public function test_business_can_load_multiple_relationships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        BusinessUnit::factory()->count(1)->create(['business_id' => $business->business_id]);
        \App\Models\Service::factory()->count(3)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $business = Business::with(['businessUnits', 'services', 'marketVertical', 'plan'])->find($business->business_id);

        $this->assertTrue($business->relationLoaded('businessUnits'));
        $this->assertTrue($business->relationLoaded('services'));
        $this->assertTrue($business->relationLoaded('marketVertical'));
        $this->assertTrue($business->relationLoaded('plan'));
        $this->assertCount(2, $business->businessUnits);
        $this->assertCount(3, $business->services);
    }

    public function test_business_relationship_counts_work(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        BusinessUnit::factory()->count(4)->create(['business_id' => $business->business_id]);
        \App\Models\Service::factory()->count(10)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $business = Business::withCount(['businessUnits', 'services'])->find($business->business_id);

        $this->assertEquals(5, $business->business_units_count);
        $this->assertEquals(10, $business->services_count);
    }

    public function test_business_soft_deletes_preserve_relationships(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = \App\Models\Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ]);

        $business->delete();

        $this->assertSoftDeleted('businesses', ['business_id' => $business->business_id]);
        $this->assertDatabaseHas('business_units', ['business_unit_id' => $unit->business_unit_id]);
        $this->assertDatabaseHas('services', ['service_id' => $service->service_id]);
    }
}
