<?php

namespace Tests\Unit\Repositories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use App\Repositories\SaleItemRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class SaleItemRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected SaleItemRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new SaleItemRepository;
    }

    protected function createSaleItem(array $attributes = []): SaleItem
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'price' => 100.00,
        ]);

        return SaleItem::factory()->create(array_merge([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'unit_price' => 100.00,
            'total_price' => 100.00,
        ], $attributes));
    }

    public function test_all_returns_paginated_results(): void
    {
        $this->createSaleItem();
        $this->createSaleItem();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_sale_item_when_exists(): void
    {
        $saleItem = $this->createSaleItem();

        $result = $this->repository->find($saleItem->sale_item_id);

        $this->assertInstanceOf(SaleItem::class, $result);
        $this->assertEquals($saleItem->sale_item_id, $result->sale_item_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_sale_item(): void
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'price' => 100.00,
        ]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'unit_price' => 100.00,
            'total_price' => 100.00,
            'quantity' => 1,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(SaleItem::class, $result);
        $this->assertEquals(100.00, $result->unit_price);
        $this->assertEquals(100.00, $result->total_price);
        $this->assertDatabaseHas('sale_items', [
            'sale_item_id' => $result->sale_item_id,
            'unit_price' => 100.00,
        ]);
    }

    public function test_update_modifies_existing_sale_item(): void
    {
        $saleItem = $this->createSaleItem(['unit_price' => 100.00, 'total_price' => 100.00]);

        $result = $this->repository->update($saleItem->sale_item_id, [
            'unit_price' => 150.00,
            'total_price' => 150.00,
            'quantity' => 1,
        ]);

        $this->assertTrue($result);
        $saleItem->refresh();
        $this->assertEquals(150.00, $saleItem->unit_price);
        $this->assertEquals(150.00, $saleItem->total_price);
    }

    public function test_update_returns_false_when_not_found(): void
    {
        $result = $this->repository->update(99999, ['unit_price' => 100.00]);

        $this->assertFalse($result);
    }

    public function test_delete_soft_deletes_sale_item(): void
    {
        $saleItem = $this->createSaleItem();

        $result = $this->repository->delete($saleItem->sale_item_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('sale_items', [
            'sale_item_id' => $saleItem->sale_item_id,
        ]);
    }

    public function test_delete_returns_false_when_not_found(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_query_returns_builder(): void
    {
        $result = $this->repository->query();

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Builder::class, $result);
    }

    public function test_query_can_be_chained(): void
    {
        $saleItem = $this->createSaleItem(['unit_price' => 100.00]);

        $result = $this->repository->query()
            ->where('unit_price', 100.00)
            ->first();

        $this->assertInstanceOf(SaleItem::class, $result);
        $this->assertEquals($saleItem->sale_item_id, $result->sale_item_id);
    }

    public function test_query_can_filter_by_sale_id(): void
    {
        $saleItem1 = $this->createSaleItem();
        $saleItem2 = $this->createSaleItem();

        $result = $this->repository->query()
            ->where('sale_id', $saleItem1->sale_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($saleItem1->sale_id, $item->sale_id);
        }
    }

    public function test_query_can_filter_by_service_id(): void
    {
        $saleItem1 = $this->createSaleItem();
        $saleItem2 = $this->createSaleItem();

        $result = $this->repository->query()
            ->where('service_id', $saleItem1->service_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($saleItem1->service_id, $item->service_id);
        }
    }

    public function test_query_can_filter_by_total_price(): void
    {
        $this->createSaleItem(['total_price' => 100.00]);
        $this->createSaleItem(['total_price' => 200.00]);
        $this->createSaleItem(['total_price' => 300.00]);

        $result = $this->repository->query()
            ->where('total_price', '>=', 200.00)
            ->get();

        $this->assertGreaterThanOrEqual(2, $result->count());
        foreach ($result as $item) {
            $this->assertGreaterThanOrEqual(200.00, $item->total_price);
        }
    }

    public function test_all_returns_empty_when_no_sale_items(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_create_handles_decimal_prices(): void
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'price' => 99.99,
        ]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'unit_price' => 99.99,
            'total_price' => 99.99,
            'quantity' => 1,
        ];

        $result = $this->repository->create($data);

        $this->assertEquals(99.99, $result->unit_price);
        $this->assertEquals(99.99, $result->total_price);
    }

    public function test_update_handles_partial_data(): void
    {
        $saleItem = $this->createSaleItem([
            'unit_price' => 100.00,
            'total_price' => 100.00,
            'quantity' => 1,
        ]);

        $result = $this->repository->update($saleItem->sale_item_id, [
            'quantity' => 2,
        ]);

        $this->assertTrue($result);
        $saleItem->refresh();
        $this->assertEquals(2, $saleItem->quantity);
        $this->assertEquals(100.00, $saleItem->unit_price); // Preservado
    }

    public function test_query_can_sum_total_price_by_sale(): void
    {
        $saleItem1 = $this->createSaleItem(['total_price' => 100.00]);
        $this->createSaleItem([
            'sale_id' => $saleItem1->sale_id,
            'total_price' => 200.00,
        ]);

        $result = $this->repository->query()
            ->where('sale_id', $saleItem1->sale_id)
            ->sum('total_price');

        $this->assertEquals(300.00, $result);
    }

    public function test_query_can_count_items_by_sale(): void
    {
        $saleItem1 = $this->createSaleItem();
        $this->createSaleItem(['sale_id' => $saleItem1->sale_id]);
        $this->createSaleItem(['sale_id' => $saleItem1->sale_id]);

        $result = $this->repository->query()
            ->where('sale_id', $saleItem1->sale_id)
            ->count();

        $this->assertEquals(3, $result);
    }

    public function test_find_handles_string_id(): void
    {
        $saleItem = $this->createSaleItem();

        $result = $this->repository->find((string) $saleItem->sale_item_id);

        $this->assertInstanceOf(SaleItem::class, $result);
        $this->assertEquals($saleItem->sale_item_id, $result->sale_item_id);
    }

    public function test_all_respects_pagination(): void
    {
        $this->createSaleItem();
        $this->createSaleItem();
        $this->createSaleItem();

        $result = $this->repository->all();

        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }
}
