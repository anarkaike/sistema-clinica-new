<?php

namespace Tests\Unit\Application\Finance;

use App\Application\Finance\Commands\CapturePaymentCommand;
use App\Application\Finance\Handlers\CapturePaymentHandler;
use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Infrastructure\Finance\Gateways\PaymentGatewayInterface;
use App\Services\Telemetry\InsightsRecorder;
use Illuminate\Contracts\Events\Dispatcher;
use Mockery;
use PHPUnit\Framework\TestCase;

class CapturePaymentHandlerTest extends TestCase
{
    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_handle_captures_payment_and_dispatches_event(): void
    {
        $transactionsRepo = Mockery::mock(TransactionsRepository::class);
        $gateway = Mockery::mock(PaymentGatewayInterface::class);
        $dispatcher = Mockery::mock(Dispatcher::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $transactionsRepo->shouldReceive('recordPayment')
            ->once()
            ->andReturn(123);

        $gateway->shouldReceive('capture')
            ->once()
            ->andReturn([
                'status' => 'captured',
                'external_payment_id' => 'EXT-123',
            ]);

        $transactionsRepo->shouldReceive('markAsCaptured')
            ->once()
            ->with(123, 'EXT-123', Mockery::type('array'));

        $transactionsRepo->shouldReceive('findById')
            ->once()
            ->with(123)
            ->andReturn(['transaction_id' => 123]);

        $dispatcher->shouldReceive('dispatch')
            ->twice();

        $insights->shouldReceive('record')
            ->once();

        $handler = new CapturePaymentHandler($transactionsRepo, $gateway, $dispatcher, $insights);

        $command = new CapturePaymentCommand(
            saleId: 1,
            transactionId: null,
            amount: Money::fromString('100.00'),
            method: PaymentMethod::from('credit_card'),
            metadata: [],
            externalReference: null
        );

        $transactionId = $handler->handle($command);

        $this->assertSame(123, $transactionId);
    }

    public function test_handle_uses_existing_transaction_id(): void
    {
        $transactionsRepo = Mockery::mock(TransactionsRepository::class);
        $gateway = Mockery::mock(PaymentGatewayInterface::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $transactionsRepo->shouldNotReceive('recordPayment');

        $gateway->shouldReceive('capture')
            ->once()
            ->andReturn([
                'status' => 'captured',
                'external_payment_id' => 'EXT-456',
            ]);

        $transactionsRepo->shouldReceive('markAsCaptured')
            ->once()
            ->with(999, 'EXT-456', Mockery::type('array'));

        $insights->shouldReceive('record')
            ->once();

        $handler = new CapturePaymentHandler($transactionsRepo, $gateway, null, $insights);

        $command = new CapturePaymentCommand(
            saleId: 1,
            transactionId: 999,
            amount: Money::fromString('50.00'),
            method: PaymentMethod::from('pix'),
            metadata: [],
            externalReference: null
        );

        $transactionId = $handler->handle($command);

        $this->assertSame(999, $transactionId);
    }

    public function test_handle_uses_command_external_reference_over_gateway(): void
    {
        $transactionsRepo = Mockery::mock(TransactionsRepository::class);
        $gateway = Mockery::mock(PaymentGatewayInterface::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $gateway->shouldReceive('capture')
            ->once()
            ->andReturn([
                'status' => 'captured',
                'external_payment_id' => 'GATEWAY-REF',
            ]);

        $transactionsRepo->shouldReceive('markAsCaptured')
            ->once()
            ->with(777, 'MANUAL-REF', Mockery::type('array'));

        $insights->shouldReceive('record')
            ->once();

        $handler = new CapturePaymentHandler($transactionsRepo, $gateway, null, $insights);

        $command = new CapturePaymentCommand(
            saleId: 1,
            transactionId: 777,
            amount: Money::fromString('75.00'),
            method: PaymentMethod::from('cash'),
            metadata: [],
            externalReference: 'MANUAL-REF'
        );

        $transactionId = $handler->handle($command);

        $this->assertSame(777, $transactionId);
    }
}
