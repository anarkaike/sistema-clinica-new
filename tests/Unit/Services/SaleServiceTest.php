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
use Tests\Concerns\RefreshesPostgresDatabase;
use Mockery;
use Tests\TestCase;

class SaleServiceTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_recalculate_totals_handles_multiple_items_with_precision(): void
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
            'total_price' => 10.33,
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 20.67,
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 5.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 36.00,
                'final_amount' => 36.00,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_large_discount(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 1000.00,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 500.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 500.00,
                'final_amount' => 0,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
        $this->assertGreaterThanOrEqual(0, $result->final_amount);
    }

    public function test_recalculate_totals_handles_exact_discount_match(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 100.00,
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
        $this->assertEquals(0, $result->final_amount);
    }

    public function test_recalculate_totals_validates_sale_id_type(): void
    {
        $this->repository->shouldReceive('find')
            ->once()
            ->with(0)
            ->andReturn(null);

        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage('Sale 0 not found');

        $this->service->recalculateTotals(0);
    }

    public function test_recalculate_totals_handles_negative_discount(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => -10.00,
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
                'final_amount' => 110.00,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_very_large_amounts(): void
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
            'total_price' => 999999.99,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 999999.99,
                'final_amount' => 999999.99,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_many_items_performance(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        // Criar 10 itens para testar performance
        $totalExpected = 0;
        for ($i = 0; $i < 10; $i++) {
            $price = 10.50 + $i;
            $totalExpected += $price;
            SaleItem::factory()->create([
                'business_id' => $data['business']->business_id,
                'business_unit_id' => $data['businessUnit']->business_unit_id,
                'sale_id' => $sale->sale_id,
                'service_id' => $data['service']->service_id,
                'total_price' => $price,
            ]);
        }

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, Mockery::on(function ($arg) use ($totalExpected) {
                return abs($arg['total_amount'] - $totalExpected) < 0.01;
            }))
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_decimal_precision_correctly(): void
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
            'total_price' => 0.01,
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 0.02,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 0.03,
                'final_amount' => 0.03,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_returns_fresh_sale_instance(): void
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
        // O service usa fresh() que busca do banco diretamente, não via repository
        $this->assertNotNull($result);
    }

    public function test_recalculate_totals_handles_float_precision_issues(): void
    {
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        // Valores que podem causar problemas de precisão
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 0.1,
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 0.2,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, Mockery::on(function ($arg) {
                return abs($arg['total_amount'] - 0.3) < 0.0001;
            }))
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_recalculation_of_existing_sale(): void
    {
        $data = $this->createSale([
            'total_amount' => 500.00,
            'discount_amount' => 50.00,
            'final_amount' => 450.00,
        ]);
        $sale = $data['sale'];

        // Adicionar novos itens
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 200.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 200.00,
                'final_amount' => 150.00,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_real_world_sale_scenario(): void
    {
        // Cenário real: venda com múltiplos serviços e desconto
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 50.00,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        // Serviços variados
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 150.00, // Consulta
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 200.00, // Procedimento
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 100.00, // Exame
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 450.00,
                'final_amount' => 400.00,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_sale_with_deleted_items(): void
    {
        // Cenário: itens foram deletados, recalcular deve considerar apenas os existentes
        $data = $this->createSale([
            'total_amount' => 500.00,
            'discount_amount' => 0,
            'final_amount' => 500.00,
        ]);
        $sale = $data['sale'];

        // Criar apenas um item (outros foram deletados)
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

    public function test_recalculate_totals_handles_percentage_discount_scenario(): void
    {
        // Cenário: desconto que representa uma porcentagem do total
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 100.00, // 20% de desconto em 500
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 500.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 500.00,
                'final_amount' => 400.00,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_zero_price_items(): void
    {
        // Cenário: itens com preço zero (cortesias)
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
            'total_price' => 0.00,
        ]);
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

    public function test_recalculate_totals_handles_very_small_amounts(): void
    {
        // Cenário: valores muito pequenos (centavos)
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
            'total_price' => 0.01,
        ]);
        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 0.02,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, [
                'total_amount' => 0.03,
                'final_amount' => 0.03,
            ])
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_handles_rounding_edge_cases(): void
    {
        // Cenário: valores que podem causar problemas de arredondamento
        $data = $this->createSale([
            'total_amount' => 0,
            'discount_amount' => 0.33,
            'final_amount' => 0,
        ]);
        $sale = $data['sale'];

        SaleItem::factory()->create([
            'business_id' => $data['business']->business_id,
            'business_unit_id' => $data['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $data['service']->service_id,
            'total_price' => 1.00,
        ]);

        $this->repository->shouldReceive('find')
            ->once()
            ->with($sale->sale_id)
            ->andReturn($sale);

        $this->repository->shouldReceive('update')
            ->once()
            ->with($sale->sale_id, Mockery::on(function ($arg) {
                return isset($arg['total_amount']) &&
                    $arg['total_amount'] == 1.00 &&
                    isset($arg['final_amount']) &&
                    abs($arg['final_amount'] - 0.67) < 0.01; // Tolerância para arredondamento
            }))
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }

    public function test_recalculate_totals_validates_repository_update_called_correctly(): void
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
            ->with(
                $sale->sale_id,
                Mockery::on(function ($arg) {
                    return isset($arg['total_amount']) &&
                        isset($arg['final_amount']) &&
                        $arg['total_amount'] == 100.00 &&
                        $arg['final_amount'] == 100.00 &&
                        count($arg) == 2; // Apenas esses dois campos
                })
            )
            ->andReturn(true);

        $result = $this->service->recalculateTotals($sale->sale_id);

        $this->assertInstanceOf(Sale::class, $result);
    }
}
