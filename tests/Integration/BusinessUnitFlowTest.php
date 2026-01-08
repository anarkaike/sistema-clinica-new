<?php

namespace Tests\Integration;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\BusinessUnitHour;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Services\BusinessUnitService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessUnitFlowTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();
    }

    public function test_complete_unit_creation_and_update_flow(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $unit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Unidade Inicial',
        ]);

        $hours = [
            ['day_of_week' => 1, 'opening_time' => '09:00', 'closing_time' => '18:00', 'is_closed' => false],
            ['day_of_week' => 2, 'opening_time' => '09:00', 'closing_time' => '18:00', 'is_closed' => false],
            ['day_of_week' => 0, 'is_closed' => true],
        ];

        $service = app(BusinessUnitService::class);
        $updatedUnit = $service->updateWithHours($unit, ['name' => 'Unidade Atualizada'], $hours);

        $this->assertEquals('Unidade Atualizada', $updatedUnit->name);
        $this->assertCount(3, $updatedUnit->businessUnitHours);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
        ]);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 0,
            'is_closed' => true,
        ]);
    }

    public function test_unit_update_preserves_existing_hours_when_not_provided(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $existingHour = BusinessUnitHour::factory()->create([
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'closing_time' => '18:00',
            'is_closed' => false,
        ]);

        $service = app(BusinessUnitService::class);
        $service->updateWithHours($unit, ['name' => 'Atualizado'], null);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_hour_id' => $existingHour->business_unit_hour_id,
            'day_of_week' => 1,
        ]);
    }

    public function test_unit_soft_delete_preserves_related_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $hour = BusinessUnitHour::factory()->create([
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
        ]);

        $unit->delete();

        $this->assertSoftDeleted('business_units', ['business_unit_id' => $unit->business_unit_id]);
        $this->assertDatabaseHas('business_unit_hours', ['business_unit_hour_id' => $hour->business_unit_hour_id]);
    }

    public function test_complete_unit_lifecycle_with_services(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $service1 = \App\Models\Service::factory()->create(['business_unit_id' => $unit->business_unit_id]);
        $service2 = \App\Models\Service::factory()->create(['business_unit_id' => $unit->business_unit_id]);

        $unit = BusinessUnit::with('services')->find($unit->business_unit_id);

        $this->assertCount(2, $unit->services);
        $this->assertTrue($unit->services->contains('service_id', $service1->service_id));
        $this->assertTrue($unit->services->contains('service_id', $service2->service_id));
    }

    public function test_unit_update_flow_with_multiple_sequential_changes(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $service = app(BusinessUnitService::class);

        $hours1 = [
            ['day_of_week' => 1, 'opening_time' => '09:00', 'closing_time' => '18:00', 'is_closed' => false],
        ];
        $service->updateWithHours($unit, ['name' => 'Primeira Atualização'], $hours1);

        $hours2 = [
            ['day_of_week' => 1, 'opening_time' => '10:00', 'closing_time' => '19:00', 'is_closed' => false],
            ['day_of_week' => 2, 'opening_time' => '09:00', 'closing_time' => '18:00', 'is_closed' => false],
        ];
        $service->updateWithHours($unit, ['name' => 'Segunda Atualização'], $hours2);

        $unit->refresh();
        $this->assertEquals('Segunda Atualização', $unit->name);
        $this->assertCount(2, $unit->businessUnitHours);
        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '10:00',
        ]);
    }

    public function test_unit_creation_with_related_entities(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $hour = BusinessUnitHour::factory()->create(['business_unit_id' => $unit->business_unit_id]);
        $service = \App\Models\Service::factory()->create(['business_unit_id' => $unit->business_unit_id]);
        $user = \App\Models\User::factory()->create();
        $role = \App\Models\Role::factory()->create();
        $membership = \App\Models\Membership::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user->id,
            'role_id' => $role->role_id,
        ]);

        $unit = BusinessUnit::with(['businessUnitHours', 'services', 'memberships'])->find($unit->business_unit_id);

        $this->assertCount(1, $unit->businessUnitHours);
        $this->assertCount(1, $unit->services);
        $this->assertCount(1, $unit->memberships);
    }
}
