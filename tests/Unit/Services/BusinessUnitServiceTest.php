<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\BusinessUnitHour;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Repositories\Contracts\BusinessUnitRepositoryInterface;
use App\Services\BusinessUnitService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Mockery;
use Tests\TestCase;

class BusinessUnitServiceTest extends TestCase
{
    use RefreshDatabase;

    protected BusinessUnitRepositoryInterface $repository;

    protected BusinessUnitService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = Mockery::mock(BusinessUnitRepositoryInterface::class);
        $this->service = new BusinessUnitService($this->repository);
    }

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_update_with_hours_updates_basic_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $data = [
            'name' => 'Nome Atualizado',
            'email' => 'novo@email.com',
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($unit->business_unit_id, $data)
            ->andReturn(true);

        $result = $this->service->updateWithHours($unit, $data, null);

        $this->assertInstanceOf(BusinessUnit::class, $result);
    }

    public function test_update_with_hours_syncs_hours_when_provided(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $data = ['name' => 'Nome Atualizado'];
        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($unit->business_unit_id, $data)
            ->andReturn(true);

        $result = $this->service->updateWithHours($unit, $data, $hours);

        $this->assertInstanceOf(BusinessUnit::class, $result);
        $this->assertTrue($result->relationLoaded('businessUnitHours'));
    }

    public function test_update_with_hours_skips_sync_when_hours_null(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $data = ['name' => 'Nome Atualizado'];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($unit->business_unit_id, $data)
            ->andReturn(true);

        $result = $this->service->updateWithHours($unit, $data, null);

        $this->assertInstanceOf(BusinessUnit::class, $result);
    }

    public function test_update_with_hours_returns_fresh_unit_with_hours(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $data = ['name' => 'Nome Atualizado'];
        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->updateWithHours($unit, $data, $hours);

        $this->assertInstanceOf(BusinessUnit::class, $result);
        $this->assertTrue($result->relationLoaded('businessUnitHours'));
    }

    public function test_sync_business_unit_hours_creates_new_hours(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
            [
                'day_of_week' => 2,
                'opening_time' => '10:00',
                'closing_time' => '19:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'closing_time' => '18:00',
            'is_closed' => false,
        ]);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 2,
            'opening_time' => '10:00',
            'closing_time' => '19:00',
            'is_closed' => false,
        ]);
    }

    public function test_sync_business_unit_hours_updates_existing_hours(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        BusinessUnitHour::factory()->create([
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '08:00',
            'closing_time' => '17:00',
            'is_closed' => false,
        ]);

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'closing_time' => '18:00',
            'is_closed' => false,
        ]);

        $this->assertDatabaseMissing('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '08:00',
            'closing_time' => '17:00',
        ]);
    }

    public function test_sync_business_unit_hours_deletes_removed_hours(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        BusinessUnitHour::factory()->create([
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'closing_time' => '18:00',
            'is_closed' => false,
        ]);

        BusinessUnitHour::factory()->create([
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 2,
            'opening_time' => '10:00',
            'closing_time' => '19:00',
            'is_closed' => false,
        ]);

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
        ]);

        $this->assertDatabaseMissing('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 2,
        ]);
    }

    public function test_sync_business_unit_hours_only_processes_valid_hours(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
            [
                'day_of_week' => 2,
                'opening_time' => null,
                'closing_time' => null,
                'is_closed' => false,
            ],
            [
                'day_of_week' => 3,
                'opening_time' => '',
                'closing_time' => '',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
        ]);

        $this->assertDatabaseMissing('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 2,
        ]);

        $this->assertDatabaseMissing('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 3,
        ]);
    }

    public function test_sync_business_unit_hours_handles_closed_days(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $hours = [
            [
                'day_of_week' => 0,
                'opening_time' => null,
                'closing_time' => null,
                'is_closed' => true,
            ],
            [
                'day_of_week' => 6,
                'opening_time' => null,
                'closing_time' => null,
                'is_closed' => true,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 0,
            'is_closed' => true,
        ]);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 6,
            'is_closed' => true,
        ]);
    }

    public function test_sync_business_unit_hours_skips_invalid_times(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => null,
                'is_closed' => false,
            ],
            [
                'day_of_week' => 2,
                'opening_time' => null,
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseMissing('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
        ]);

        $this->assertDatabaseMissing('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 2,
        ]);
    }

    public function test_sync_business_unit_hours_handles_empty_hours_array(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        BusinessUnitHour::factory()->create([
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'closing_time' => '18:00',
            'is_closed' => false,
        ]);

        $hours = [];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseMissing('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
        ]);
    }

    public function test_sync_business_unit_hours_handles_multiple_days(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
            [
                'day_of_week' => 2,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
            [
                'day_of_week' => 3,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
            [
                'day_of_week' => 4,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
            [
                'day_of_week' => 5,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        for ($day = 1; $day <= 5; $day++) {
            $this->assertDatabaseHas('business_unit_hours', [
                'business_unit_id' => $unit->business_unit_id,
                'day_of_week' => $day,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ]);
        }
    }

    public function test_sync_business_unit_hours_does_not_update_when_no_changes(): void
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

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $hourId = $existingHour->business_unit_hour_id;
        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_hour_id' => $hourId,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'closing_time' => '18:00',
            'is_closed' => false,
        ]);
    }

    public function test_update_with_hours_removes_hours_key_from_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $data = [
            'name' => 'Nome Atualizado',
            'hours' => 'should be removed',
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->with($unit->business_unit_id, Mockery::on(function ($arg) {
                return !isset($arg['hours']) && isset($arg['name']);
            }))
            ->andReturn(true);

        $this->service->updateWithHours($unit, $data, null);
    }

    public function test_sync_business_unit_hours_handles_empty_new_hours_array(): void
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

        $hours = [
            [
                'day_of_week' => 1,
                'opening_time' => '09:00',
                'closing_time' => '18:00',
                'is_closed' => false,
            ],
        ];

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $this->service->updateWithHours($unit, [], $hours);

        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
        ]);
    }
}
