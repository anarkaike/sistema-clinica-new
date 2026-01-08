<?php

namespace Tests\Unit\Application\Finance;

use App\Application\Finance\Commands\RegisterSaleCommand;
use App\Application\Finance\Data\RegisterSaleData;
use App\Application\Finance\Handlers\RegisterSaleHandler;
use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\Events\SaleRegistered;
use App\Services\Telemetry\InsightsRecorder;
use Illuminate\Contracts\Events\Dispatcher;
use Mockery;
use PHPUnit\Framework\TestCase;

class RegisterSaleHandlerTest extends TestCase
{
    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_handle_creates_sale_and_dispatches_event(): void
    {
        $salesRepo = Mockery::mock(SalesRepository::class);
        $dispatcher = Mockery::mock(Dispatcher::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $salesRepo->shouldReceive('createSaleAggregate')
            ->once()
            ->andReturn(42);

        $salesRepo->shouldReceive('findSaleAggregate')
            ->once()
            ->with(42)
            ->andReturn(['sale' => ['sale_id' => 42]]);

        $dispatcher->shouldReceive('dispatch')
            ->twice();

        $insights->shouldReceive('record')
            ->once();

        $handler = new RegisterSaleHandler($salesRepo, $dispatcher, $insights);

        $payload = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'user_patient_id' => 1,
            'total_amount' => 100.00,
            'discount_amount' => 0.00,
            'final_amount' => 100.00,
            'payment_method' => 'cash',
            'payment_metadata' => [],
            'installment_plan' => null,
            'items' => [
                [
                    'service_id' => 1,
                    'quantity' => 1,
                    'unit_price' => 100.00,
                    'total_price' => 100.00,
                ],
            ],
        ];

        $command = RegisterSaleCommand::fromArray($payload);
        $saleId = $handler->handle($command);

        $this->assertSame(42, $saleId);
    }

    public function test_handle_works_without_dispatcher(): void
    {
        $salesRepo = Mockery::mock(SalesRepository::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $salesRepo->shouldReceive('createSaleAggregate')
            ->once()
            ->andReturn(99);

        $insights->shouldReceive('record')
            ->once();

        $handler = new RegisterSaleHandler($salesRepo, null, $insights);

        $payload = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'user_patient_id' => 1,
            'total_amount' => 50.00,
            'discount_amount' => 0.00,
            'final_amount' => 50.00,
            'payment_method' => 'pix',
            'payment_metadata' => [],
            'installment_plan' => null,
            'items' => [
                [
                    'service_id' => 2,
                    'quantity' => 1,
                    'unit_price' => 50.00,
                    'total_price' => 50.00,
                ],
            ],
        ];

        $command = RegisterSaleCommand::fromArray($payload);
        $saleId = $handler->handle($command);

        $this->assertSame(99, $saleId);
    }
}
