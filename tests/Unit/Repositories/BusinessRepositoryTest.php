<?php

namespace Tests\Unit\Repositories;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Repositories\BusinessRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BusinessRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected BusinessRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new BusinessRepository();
    }

    public function test_all_returns_paginated_results(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        Business::factory()->count(5)->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $result = $this->repository->find($business->business_id);

        $this->assertInstanceOf(Business::class, $result);
        $this->assertEquals($business->business_id, $result->business_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $data = [
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
            'name' => 'Nova Empresa',
            'slug' => 'nova-empresa',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Business::class, $result);
        $this->assertDatabaseHas('businesses', [
            'business_id' => $result->business_id,
            'name' => 'Nova Empresa',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id, 'name' => 'Nome Original']);

        $result = $this->repository->update($business->business_id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('businesses', [
            'business_id' => $business->business_id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['name' => 'teste']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $result = $this->repository->delete($business->business_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('businesses', [
            'business_id' => $business->business_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }
}
