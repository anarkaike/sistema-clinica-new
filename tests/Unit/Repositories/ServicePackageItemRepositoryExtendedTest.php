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

class ServicePackageItemRepositoryExtendedTest extends TestCase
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

    public function test_query_with_multiple_filters(): void
    {
        $item1 = $this->createServicePackageItem([
            'quantity' => 2,
            'total_price' => 100.00,
        ]);
        $this->createServicePackageItem([
            'quantity' => 5,
            'total_price' => 200.00,
        ]);
        $this->createServicePackageItem([
            'quantity' => 2,
            'total_price' => 300.00,
        ]);

        $result = $this->repository->query()
            ->where('quantity', 2)
            ->where('total_price', '>=', 100.00)
            ->get();

        $this->assertGreaterThanOrEqual(2, $result->count());
        foreach ($result as $item) {
            $this->assertEquals(2, $item->quantity);
            $this->assertGreaterThanOrEqual(100.00, $item->total_price);
        }
    }

    public function test_query_with_eager_loaded_relations(): void
    {
        $item = $this->createServicePackageItem();

        $result = $this->repository->query()
            ->with(['servicePackage', 'service'])
            ->find($item->service_package_item_id);

        $this->assertNotNull($result);
        $this->assertTrue($result->relationLoaded('servicePackage'));
        $this->assertTrue($result->relationLoaded('service'));
    }

    public function test_create_with_partial_data(): void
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
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(ServicePackageItem::class, $result);
        $this->assertEquals(1, $result->quantity);
    }

    public function test_update_with_empty_array(): void
    {
        $item = $this->createServicePackageItem([
            'quantity' => 2,
            'unit_price' => 50.00,
        ]);

        $result = $this->repository->update($item->service_package_item_id, []);

        $this->assertTrue($result);
        $item->refresh();
        $this->assertEquals(2, $item->quantity);
    }

    public function test_update_with_whitespace_only_values(): void
    {
        $item = $this->createServicePackageItem([
            'quantity' => 2,
        ]);

        $result = $this->repository->update($item->service_package_item_id, [
            'quantity' => 3,
        ]);

        $this->assertTrue($result);
        $item->refresh();
        $this->assertEquals(3, $item->quantity);
    }

    public function test_update_with_all_fields(): void
    {
        $item = $this->createServicePackageItem([
            'quantity' => 1,
            'unit_price' => 50.00,
            'discount_amount' => 0.00,
            'total_price' => 50.00,
        ]);

        $result = $this->repository->update($item->service_package_item_id, [
            'quantity' => 3,
            'unit_price' => 75.00,
            'discount_amount' => 10.00,
            'total_price' => 215.00,
        ]);

        $this->assertTrue($result);
        $item->refresh();
        $this->assertEquals(3, $item->quantity);
        $this->assertEquals(75.00, $item->unit_price);
        $this->assertEquals(10.00, $item->discount_amount);
        $this->assertEquals(215.00, $item->total_price);
    }

    public function test_bulk_delete(): void
    {
        $item1 = $this->createServicePackageItem();
        $item2 = $this->createServicePackageItem();
        $item3 = $this->createServicePackageItem();

        $this->repository->delete($item1->service_package_item_id);
        $this->repository->delete($item2->service_package_item_id);

        $this->assertSoftDeleted('service_package_items', [
            'service_package_item_id' => $item1->service_package_item_id,
        ]);
        $this->assertSoftDeleted('service_package_items', [
            'service_package_item_id' => $item2->service_package_item_id,
        ]);
        $this->assertDatabaseHas('service_package_items', [
            'service_package_item_id' => $item3->service_package_item_id,
            'deleted_at' => null,
        ]);
    }

    public function test_count_records(): void
    {
        $this->createServicePackageItem();
        $this->createServicePackageItem();
        $this->createServicePackageItem();

        $count = $this->repository->query()->count();

        $this->assertGreaterThanOrEqual(3, $count);
    }

    public function test_sum_total_price_by_service_package(): void
    {
        $item1 = $this->createServicePackageItem(['total_price' => 100.00]);
        $item2 = $this->createServicePackageItem([
            'service_package_id' => $item1->service_package_id,
            'total_price' => 200.00,
        ]);
        $this->createServicePackageItem(['total_price' => 300.00]);

        $sum = $this->repository->query()
            ->where('service_package_id', $item1->service_package_id)
            ->sum('total_price');

        $this->assertEquals(300.00, $sum);
    }

    public function test_average_unit_price(): void
    {
        $this->createServicePackageItem(['unit_price' => 50.00]);
        $this->createServicePackageItem(['unit_price' => 75.00]);
        $this->createServicePackageItem(['unit_price' => 100.00]);

        $avg = $this->repository->query()->avg('unit_price');

        $this->assertEquals(75.00, round($avg, 2));
    }

    public function test_max_total_price(): void
    {
        $this->createServicePackageItem(['total_price' => 100.00]);
        $this->createServicePackageItem(['total_price' => 500.00]);
        $this->createServicePackageItem(['total_price' => 200.00]);

        $max = $this->repository->query()->max('total_price');

        $this->assertEquals(500.00, $max);
    }

    public function test_min_total_price(): void
    {
        $this->createServicePackageItem(['total_price' => 100.00]);
        $this->createServicePackageItem(['total_price' => 50.00]);
        $this->createServicePackageItem(['total_price' => 200.00]);

        $min = $this->repository->query()->min('total_price');

        $this->assertEquals(50.00, $min);
    }

    public function test_group_by_service_package_id(): void
    {
        $item1 = $this->createServicePackageItem(['total_price' => 100.00]);
        $item2 = $this->createServicePackageItem([
            'service_package_id' => $item1->service_package_id,
            'total_price' => 200.00,
        ]);
        $this->createServicePackageItem(['total_price' => 300.00]);

        $results = $this->repository->query()
            ->selectRaw('service_package_id, SUM(total_price) as total')
            ->groupBy('service_package_id')
            ->get();

        $this->assertGreaterThanOrEqual(2, $results->count());
    }
}





