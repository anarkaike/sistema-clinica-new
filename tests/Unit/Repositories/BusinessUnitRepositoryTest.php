<?php

namespace Tests\Unit\Repositories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Repositories\BusinessUnitRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BusinessUnitRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected BusinessUnitRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new BusinessUnitRepository;
    }

    public function test_all_returns_paginated_results(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(5)->create(['business_id' => $business->business_id]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $result = $this->repository->find($unit->business_unit_id);

        $this->assertInstanceOf(BusinessUnit::class, $result);
        $this->assertEquals($unit->business_unit_id, $result->business_unit_id);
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
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $data = [
            'business_id' => $business->business_id,
            'name' => 'Nova Unidade',
            'email' => 'unidade@example.com',
            'timezone' => 'America/Sao_Paulo',
            'currency' => 'BRL',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(BusinessUnit::class, $result);
        $this->assertDatabaseHas('business_units', [
            'business_unit_id' => $result->business_unit_id,
            'name' => 'Nova Unidade',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id, 'name' => 'Nome Original']);

        $result = $this->repository->update($unit->business_unit_id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('business_units', [
            'business_unit_id' => $unit->business_unit_id,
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
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $result = $this->repository->delete($unit->business_unit_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('business_units', [
            'business_unit_id' => $unit->business_unit_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_create_handles_all_fields(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $data = [
            'business_id' => $business->business_id,
            'name' => 'Unidade Completa',
            'email' => 'completa@example.com',
            'phone' => '11999999999',
            'address' => 'Rua Teste, 123',
            'timezone' => 'America/New_York',
            'opening_time' => '08:00',
            'closing_time' => '20:00',
            'currency' => 'USD',
            'tax_rate' => 15.5,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(BusinessUnit::class, $result);
        $this->assertEquals('Unidade Completa', $result->name);
        $this->assertEquals('11999999999', $result->phone);
        $this->assertEquals('America/New_York', $result->timezone);
        $this->assertEquals('15.50', (string) $result->tax_rate);
    }

    public function test_update_handles_partial_data(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'name' => 'Nome Original',
            'phone' => '11999999999',
        ]);

        $result = $this->repository->update($unit->business_unit_id, ['name' => 'Nome Atualizado']);

        $this->assertTrue($result);
        $unit->refresh();
        $this->assertEquals('Nome Atualizado', $unit->name);
        $this->assertEquals('11999999999', $unit->phone);
    }

    public function test_update_handles_decimal_tax_rate(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $result = $this->repository->update($unit->business_unit_id, ['tax_rate' => 18.75]);

        $this->assertTrue($result);
        $unit->refresh();
        $this->assertEquals('18.75', (string) $unit->tax_rate);
    }

    public function test_all_respects_pagination(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(25)->create(['business_id' => $business->business_id]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertLessThanOrEqual(15, $result->count());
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
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        BusinessUnit::factory()->count(3)->create(['business_id' => $business->business_id, 'name' => 'Test Unit']);

        $result = $this->repository->query()->where('name', 'Test Unit')->count();

        $this->assertEquals(3, $result);
    }

    public function test_find_uses_where_key_for_custom_primary_key(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $result = $this->repository->find($unit->business_unit_id);

        $this->assertInstanceOf(BusinessUnit::class, $result);
        $this->assertEquals($unit->business_unit_id, $result->business_unit_id);
    }
}
