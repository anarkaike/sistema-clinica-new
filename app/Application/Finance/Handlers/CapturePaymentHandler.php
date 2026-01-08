<?php

namespace App\Application\Finance\Handlers;

use App\Application\Finance\Commands\CapturePaymentCommand;
use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Infrastructure\Finance\Gateways\PaymentGatewayInterface;
use App\Domain\Finance\Events\PaymentCaptured;
use App\Events\ModelChanged;
use App\Models\Transaction;
use App\Services\Telemetry\InsightsRecorder;
use Illuminate\Contracts\Events\Dispatcher;

class CapturePaymentHandler
{
    public function __construct(
        protected TransactionsRepository $transactions,
        protected PaymentGatewayInterface $gateway,
        protected ?Dispatcher $events = null,
        protected ?InsightsRecorder $insights = null
    ) {
    }

    public function handle(CapturePaymentCommand $command): int
    {
        $transactionId = $command->transactionId;

        if (! $transactionId) {
            $transactionId = $this->transactions->recordPayment(
                saleId: $command->saleId,
                amount: $command->amount,
                method: $command->method,
                metadata: $command->metadata
            );
        }

        $gatewayResponse = $this->gateway->capture(
            saleId: $command->saleId,
            amount: $command->amount,
            method: $command->method,
            metadata: $command->metadata
        );

        $externalReference = $command->externalReference
            ?? ($gatewayResponse['external_payment_id'] ?? null);

        $this->transactions->markAsCaptured(
            $transactionId,
            $externalReference,
            $gatewayResponse
        );

        $this->dispatchEvents($command->saleId, $transactionId);
        $this->recordInsights($command, $transactionId, $gatewayResponse);

        return $transactionId;
    }

    protected function recordInsights(CapturePaymentCommand $command, int $transactionId, array $gatewayResponse): void
    {
        $this->insights?->record(
            source: 'finance_payments',
            type: 'payment_captured',
            severity: 'info',
            message: sprintf('Payment captured — sale #%d, transaction #%d, amount: %.2f', $command->saleId, $transactionId, $command->amount->toFloat()),
            metadata: [
                'sale_id' => $command->saleId,
                'transaction_id' => $transactionId,
                'amount' => $command->amount->toFloat(),
                'payment_method' => $command->method->method,
                'external_reference' => $gatewayResponse['external_payment_id'] ?? null,
            ]
        );
    }

    protected function dispatchEvents(int $saleId, int $transactionId): void
    {
        if (! $this->events) {
            return;
        }

        $transaction = $this->transactions->findById($transactionId);

        $payload = [
            'sale_id' => $saleId,
            'transaction' => $transaction,
        ];

        $this->events->dispatch(new PaymentCaptured(
            saleId: $saleId,
            transactionId: $transactionId,
            payload: $payload
        ));

        if ($transaction) {
            $this->events->dispatch(new ModelChanged(
                modelClass: Transaction::class,
                action: 'updated',
                model: $transaction
            ));
        }
    }
}
