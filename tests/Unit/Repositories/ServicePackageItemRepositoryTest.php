<?php

namespace Tests\Unit\Repositories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use App\Repositories\ServicePackageItemRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageItemRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected ServicePackageItemRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new ServicePackageItemRepository;
    }

    protected function createServicePackageItem(array $attributes = []): ServicePackageItem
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
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        return ServicePackageItem::factory()->create(array_merge([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ], $attributes));
    }

    public function test_all_returns_paginated_results(): void
    {
        $this->createServicePackageItem();
        $this->createServicePackageItem();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_service_package_item_when_exists(): void
    {
        $item = $this->createServicePackageItem();

        $result = $this->repository->find($item->service_package_item_id);

        $this->assertInstanceOf(ServicePackageItem::class, $result);
        $this->assertEquals($item->service_package_item_id, $result->service_package_item_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_service_package_item(): void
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
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $data = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 3,
            'unit_price' => 75.00,
            'discount_amount' => 10.00,
            'total_price' => 215.00,
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ServicePackageItem::class, $result);
        $this->assertDatabaseHas('service_package_items', [
            'service_package_item_id' => $result->service_package_item_id,
            'quantity' => 3,
            'unit_price' => 75.00,
            'total_price' => 215.00,
        ]);
    }

    public function test_update_modifies_existing_service_package_item(): void
    {
        $item = $this->createServicePackageItem([
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ]);

        $data = [
            'quantity' => 5,
            'unit_price' => 60.00,
            'total_price' => 300.00,
        ];

        $result = $this->repository->update($item->service_package_item_id, $data);

        $this->assertTrue($result);
        $item->refresh();
        $this->assertEquals(5, $item->quantity);
        $this->assertEquals(60.00, $item->unit_price);
        $this->assertEquals(300.00, $item->total_price);
    }

    public function test_update_returns_false_for_nonexistent_item(): void
    {
        $result = $this->repository->update(99999, ['quantity' => 1]);

        $this->assertFalse($result);
    }

    public function test_delete_removes_service_package_item(): void
    {
        $item = $this->createServicePackageItem();

        $result = $this->repository->delete($item->service_package_item_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('service_package_items', [
            'service_package_item_id' => $item->service_package_item_id,
        ]);
    }

    public function test_delete_returns_false_for_nonexistent_item(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_query_can_filter_by_service_package_id(): void
    {
        $item1 = $this->createServicePackageItem();
        $item2 = $this->createServicePackageItem();

        $result = $this->repository->query()
            ->where('service_package_id', $item1->service_package_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($item1->service_package_id, $item->service_package_id);
        }
    }

    public function test_query_can_filter_by_service_id(): void
    {
        $item1 = $this->createServicePackageItem();
        $item2 = $this->createServicePackageItem();

        $result = $this->repository->query()
            ->where('service_id', $item1->service_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($item1->service_id, $item->service_id);
        }
    }

    public function test_query_can_filter_by_quantity(): void
    {
        $this->createServicePackageItem(['quantity' => 1]);
        $this->createServicePackageItem(['quantity' => 5]);
        $this->createServicePackageItem(['quantity' => 10]);

        $result = $this->repository->query()
            ->where('quantity', '>=', 5)
            ->get();

        $this->assertGreaterThanOrEqual(2, $result->count());
        foreach ($result as $item) {
            $this->assertGreaterThanOrEqual(5, $item->quantity);
        }
    }

    public function test_query_can_filter_by_total_price(): void
    {
        $this->createServicePackageItem(['total_price' => 50.00]);
        $this->createServicePackageItem(['total_price' => 150.00]);
        $this->createServicePackageItem(['total_price' => 300.00]);

        $result = $this->repository->query()
            ->where('total_price', '>=', 150.00)
            ->get();

        $this->assertGreaterThanOrEqual(2, $result->count());
        foreach ($result as $item) {
            $this->assertGreaterThanOrEqual(150.00, $item->total_price);
        }
    }

    public function test_all_returns_empty_when_no_items(): void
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
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $package = ServicePackage::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $data = [
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
            'quantity' => 1,
            'unit_price' => 99.99,
            'total_price' => 99.99,
        ];

        $result = $this->repository->create($data);

        $this->assertEquals(99.99, $result->unit_price);
        $this->assertEquals(99.99, $result->total_price);
    }

    public function test_update_handles_partial_data(): void
    {
        $item = $this->createServicePackageItem([
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ]);

        $result = $this->repository->update($item->service_package_item_id, [
            'quantity' => 3,
        ]);

        $this->assertTrue($result);
        $item->refresh();
        $this->assertEquals(3, $item->quantity);
        $this->assertEquals(50.00, $item->unit_price);
    }

    public function test_query_can_order_by_quantity(): void
    {
        $this->createServicePackageItem(['quantity' => 5]);
        $this->createServicePackageItem(['quantity' => 1]);
        $this->createServicePackageItem(['quantity' => 3]);

        $result = $this->repository->query()
            ->orderBy('quantity', 'asc')
            ->get();

        $this->assertGreaterThanOrEqual(3, $result->count());
        $quantities = $result->pluck('quantity')->toArray();
        $sorted = $quantities;
        sort($sorted);
        $this->assertEquals($sorted, $quantities);
    }

    public function test_query_can_order_by_total_price(): void
    {
        $this->createServicePackageItem(['total_price' => 300.00]);
        $this->createServicePackageItem(['total_price' => 100.00]);
        $this->createServicePackageItem(['total_price' => 200.00]);

        $result = $this->repository->query()
            ->orderBy('total_price', 'desc')
            ->get();

        $this->assertGreaterThanOrEqual(3, $result->count());
        $prices = $result->pluck('total_price')->toArray();
        $sorted = $prices;
        rsort($sorted);
        $this->assertEquals($sorted, $prices);
    }
}





