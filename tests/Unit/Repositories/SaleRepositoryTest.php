<?php

namespace Tests\Unit\Repositories;

use App\Models\Sale;
use App\Repositories\SaleRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SaleRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected SaleRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new SaleRepository();
    }

    public function test_all_returns_paginated_results(): void
    {
        Sale::factory()->count(5)->create();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $sale = Sale::factory()->create();

        $result = $this->repository->find($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
        $this->assertEquals($sale->sale_id, $result->sale_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $data = [
            'business_id' => 1,
            'user_patient_id' => 1,
            'total_amount' => 100.00,
            'final_amount' => 100.00,
            'status' => 'pending',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Sale::class, $result);
        $this->assertDatabaseHas('sales', [
            'sale_id' => $result->sale_id,
            'status' => 'pending',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $sale = Sale::factory()->create(['status' => 'pending']);

        $result = $this->repository->update($sale->sale_id, ['status' => 'completed']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('sales', [
            'sale_id' => $sale->sale_id,
            'status' => 'completed',
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['status' => 'completed']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $sale = Sale::factory()->create();

        $result = $this->repository->delete($sale->sale_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('sales', [
            'sale_id' => $sale->sale_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }
}
