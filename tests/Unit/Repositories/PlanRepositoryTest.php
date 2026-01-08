<?php

namespace Tests\Unit\Repositories;

use App\Models\Plan;
use App\Repositories\PlanRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class PlanRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected PlanRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new PlanRepository;
    }

    protected function createPlan(array $attributes = []): Plan
    {
        return Plan::factory()->create($attributes);
    }

    public function test_all_returns_paginated_results(): void
    {
        $this->createPlan();
        $this->createPlan();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_plan_when_exists(): void
    {
        $plan = $this->createPlan();

        $result = $this->repository->find($plan->plan_id);

        $this->assertInstanceOf(Plan::class, $result);
        $this->assertEquals($plan->plan_id, $result->plan_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_plan(): void
    {
        $data = [
            'name' => 'Test Plan',
            'description' => 'Test Description',
            'price' => 99.99,
            'billing_cycle' => 'monthly',
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Plan::class, $result);
        $this->assertEquals(99.99, $result->price);
        $this->assertTrue($result->is_active);
        $this->assertDatabaseHas('plans', [
            'plan_id' => $result->plan_id,
        ]);
    }

    public function test_update_modifies_existing_plan(): void
    {
        $plan = $this->createPlan(['price' => 50.00]);

        $result = $this->repository->update($plan->plan_id, [
            'price' => 150.00,
            'is_active' => false,
        ]);

        $this->assertTrue($result);
        $plan->refresh();
        $this->assertEquals(150.00, $plan->price);
        $this->assertFalse($plan->is_active);
    }

    public function test_update_returns_false_when_not_found(): void
    {
        $result = $this->repository->update(99999, ['name' => 'Test']);

        $this->assertFalse($result);
    }

    public function test_delete_hard_deletes_plan(): void
    {
        $plan = $this->createPlan();

        $result = $this->repository->delete($plan->plan_id);

        $this->assertTrue($result);
        $this->assertDatabaseMissing('plans', [
            'plan_id' => $plan->plan_id,
        ]);
    }

    public function test_delete_returns_false_when_not_found(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_all_returns_empty_when_no_plans(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_find_handles_string_id(): void
    {
        $plan = $this->createPlan();

        $result = $this->repository->find((string) $plan->plan_id);

        $this->assertInstanceOf(Plan::class, $result);
        $this->assertEquals($plan->plan_id, $result->plan_id);
    }

    public function test_update_handles_partial_data(): void
    {
        $plan = $this->createPlan(['price' => 100.00]);

        $result = $this->repository->update($plan->plan_id, [
            'price' => 200.00,
        ]);

        $this->assertTrue($result);
        $plan->refresh();
        $this->assertEquals(200.00, $plan->price);
    }

    public function test_all_respects_pagination(): void
    {
        for ($i = 0; $i < 30; $i++) {
            $this->createPlan();
        }

        $result = $this->repository->all();

        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }

    public function test_create_handles_decimal_price(): void
    {
        $data = [
            'name' => 'Premium Plan',
            'description' => 'Premium Description',
            'price' => 199.99,
            'billing_cycle' => 'monthly',
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertEquals(199.99, $result->price);
    }

    public function test_create_handles_zero_price(): void
    {
        $data = [
            'name' => 'Free Plan',
            'description' => 'Free Description',
            'price' => 0.00,
            'billing_cycle' => 'monthly',
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertEquals(0.00, $result->price);
    }

    public function test_update_handles_price_changes(): void
    {
        $plan = $this->createPlan(['price' => 100.00]);

        $result = $this->repository->update($plan->plan_id, [
            'price' => 250.50,
        ]);

        $this->assertTrue($result);
        $plan->refresh();
        $this->assertEquals(250.50, $plan->price);
    }

    public function test_create_handles_boolean_is_active(): void
    {
        $data = [
            'name' => 'Active Plan',
            'description' => 'Active Description',
            'price' => 50.00,
            'billing_cycle' => 'monthly',
            'is_active' => true,
        ];

        $result = $this->repository->create($data);

        $this->assertTrue($result->is_active);
        $this->assertIsBool($result->is_active);
    }

    public function test_update_can_activate_and_deactivate(): void
    {
        $plan = $this->createPlan(['is_active' => true]);

        $result = $this->repository->update($plan->plan_id, [
            'is_active' => false,
        ]);

        $this->assertTrue($result);
        $plan->refresh();
        $this->assertFalse($plan->is_active);

        $result = $this->repository->update($plan->plan_id, [
            'is_active' => true,
        ]);

        $this->assertTrue($result);
        $plan->refresh();
        $this->assertTrue($plan->is_active);
    }

    public function test_find_handles_numeric_string_id(): void
    {
        $plan = $this->createPlan();

        $result = $this->repository->find((string) $plan->plan_id);

        $this->assertInstanceOf(Plan::class, $result);
        $this->assertEquals($plan->plan_id, $result->plan_id);
    }
}
