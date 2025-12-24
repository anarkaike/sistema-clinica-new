<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use App\Repositories\Contracts\SaleRepositoryInterface;
use App\Services\SaleService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Mockery;
use Tests\TestCase;

class SaleServiceTest extends TestCase
{
    use RefreshDatabase;

    protected SaleRepositoryInterface $repository;

    protected SaleService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = Mockery::mock(SaleRepositoryInterface::class);
        $this->service = new SaleService($this->repository);
    }

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    protected function createSale(array $attributes = []): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create([
            'user_id' => $user->id,
        ]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $sale = Sale::factory()->create(array_merge([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'discount_amount' => 0,
        ], $attributes));

        return [
            'sale' => $sale,
            'business' => $business,
            'businessUnit' => $businessUnit,
            'service' => $service,
        ];
    }

    public function test_recalculate_totals_sums_sale_items(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 100.50,
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 200.75,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 301.25,
                'final_amount' => 301.25,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_applies_discount(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 50.00,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 100.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 100.00,
                'final_amount' => 50.00,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_prevents_negative_final_amount(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 150.00,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 100.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 100.00,
                'final_amount' => 0,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_throws_when_sale_not_found(): void
    {
        $this->repository->shouldReceive('find')
            ->once()
            ->with(99999)
            ->andReturn(null);

        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('Sale 99999 not found');

        $this->service->recalculateTotals(99999);
    }

    public function test_recalculate_totals_handles_zero_items(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 0,
                'final_amount' => 0,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_null_discount_amount(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];
        // Simula discount_amount como null no model (mesmo que não possa ser null no banco)
        $sale->setAttribute('discount_amount', null);

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 100.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 100.00,
                'final_amount' => 100.00,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_updates_sale_via_repository(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 50.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, Mockery::type('array'))
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_returns_fresh_sale(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 100.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }
}
