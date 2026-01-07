<?php

namespace App\Application\Finance\Handlers;

use App\Application\Finance\Commands\CapturePaymentCommand;
use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Domain\Finance\Events\PaymentCaptured;
use App\Events\ModelChanged;
use App\Models\Transaction;
use Illuminate\Contracts\Events\Dispatcher;

class CapturePaymentHandler
{
    public function __construct(
        protected TransactionsRepository $transactions,
        protected ?Dispatcher $events = null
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

        $this->transactions->markAsCaptured($transactionId, $command->externalReference);

        $this->dispatchEvents($command->saleId, $transactionId);

        return $transactionId;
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
