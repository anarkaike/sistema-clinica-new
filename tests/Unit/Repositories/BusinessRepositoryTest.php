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
        $this->repository = new BusinessRepository;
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

    public function test_create_handles_colors_and_images_arrays(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $data = [
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
            'name' => 'Empresa com Cores',
            'colors' => ['primary' => '#FF0000', 'secondary' => '#00FF00'],
            'images' => ['logo' => 'logo.png', 'banner' => 'banner.png'],
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Business::class, $result);
        $this->assertIsArray($result->colors);
        $this->assertIsArray($result->images);
        $this->assertEquals('#FF0000', $result->colors['primary']);
        $this->assertEquals('logo.png', $result->images['logo']);
    }

    public function test_update_handles_partial_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
            'name' => 'Nome Original',
            'domain' => 'original.com',
        ]);

        $result = $this->repository->update($business->business_id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $business->refresh();
        $this->assertEquals('Nome Atualizado', $business->name);
        $this->assertEquals('original.com', $business->domain);
    }

    public function test_find_uses_where_key_for_custom_primary_key(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $result = $this->repository->find($business->business_id);

        $this->assertInstanceOf(Business::class, $result);
        $this->assertEquals($business->business_id, $result->business_id);
    }

    public function test_all_respects_pagination(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        Business::factory()->count(25)->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertLessThanOrEqual(15, $result->count());
    }

    public function test_update_handles_null_values(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
            'domain' => 'example.com',
        ]);

        $result = $this->repository->update($business->business_id, ['domain' => null]);

        $this->assertTrue($result);
        $business->refresh();
        $this->assertNull($business->domain);
    }

    public function test_query_returns_builder(): void
    {
        $result = $this->repository->query();

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Builder::class, $result);
    }

    public function test_query_can_be_chained(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        Business::factory()->count(3)->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id, 'name' => 'Test Business']);

        $result = $this->repository->query()->where('name', 'Test Business')->count();

        $this->assertEquals(3, $result);
    }
}
