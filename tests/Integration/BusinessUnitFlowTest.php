<?php

namespace Tests\Integration;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\BusinessUnitHour;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Services\BusinessUnitService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BusinessUnitFlowTest extends TestCase
{
    use RefreshDatabase;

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
}
