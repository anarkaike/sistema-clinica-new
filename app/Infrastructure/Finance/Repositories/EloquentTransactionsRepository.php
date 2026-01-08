<?php

namespace App\Infrastructure\Finance\Repositories;

use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Models\Transaction;
use Illuminate\Support\Collection;

class EloquentTransactionsRepository implements TransactionsRepository
{
    public function findById(int $transactionId): ?array
    {
        $transaction = Transaction::find($transactionId);

        return $transaction?->toArray();
    }

    public function findPendingBySale(int $saleId): Collection
    {
        return Transaction::where('sale_id', $saleId)
            ->whereNull('external_payment_id')
            ->get();
    }

    public function recordPayment(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        array $metadata = []
    ): int {
        $transaction = Transaction::create([
            'sale_id' => $saleId,
            'amount' => $amount->toFloat(),
            'payment_method' => $method->value,
            'transaction_date' => now(),
            'payment_metadata' => $metadata,
        ]);

        return $transaction->transaction_id;
    }

    public function markAsCaptured(
        int $transactionId,
        ?string $externalReference = null,
        array $gatewayPayload = []
    ): void {
        Transaction::where('transaction_id', $transactionId)->update([
            'external_payment_id' => $externalReference,
            'payment_metadata' => array_merge(
                Transaction::find($transactionId)->payment_metadata ?? [],
                ['gateway_response' => $gatewayPayload]
            ),
        ]);
    }

    public function markAsFailed(int $transactionId, string $reason): void
    {
        Transaction::where('transaction_id', $transactionId)->update([
            'payment_metadata' => array_merge(
                Transaction::find($transactionId)->payment_metadata ?? [],
                ['failure_reason' => $reason, 'failed_at' => now()->toIso8601String()]
            ),
        ]);
    }
}
