<?php

namespace App\Infrastructure\Finance\Persistence;

use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Models\Sale;
use App\Models\Transaction;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class EloquentTransactionsRepository implements TransactionsRepository
{
    public function __construct(
        protected Transaction $transactions,
        protected Sale $sales
    ) {
    }

    public function findById(int $transactionId): ?array
    {
        $transaction = $this->transactions->newQuery()->find($transactionId);

        return $transaction?->toArray();
    }

    public function findPendingBySale(int $saleId): Collection
    {
        return $this->transactions->newQuery()
            ->where('sale_id', $saleId)
            ->whereNull('external_payment_id')
            ->get();
    }

    public function recordPayment(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        array $metadata = []
    ): int {
        /** @var Sale $sale */
        $sale = $this->sales->newQuery()->findOrFail($saleId);

        $transaction = $this->transactions->newQuery()->create([
            'business_id' => $sale->business_id,
            'business_unit_id' => $sale->business_unit_id,
            'sale_id' => $saleId,
            'amount' => $amount->toFloat(),
            'payment_method' => $method->method,
            'transaction_date' => $metadata['transaction_date'] ?? now(),
            'external_payment_id' => $metadata['external_payment_id'] ?? null,
            'status_lookup_id' => $metadata['status_lookup_id'] ?? null,
            'created_by' => $metadata['created_by'] ?? $sale->created_by,
        ]);

        return (int) $transaction->getKey();
    }

    public function markAsCaptured(
        int $transactionId,
        ?string $externalReference = null,
        array $gatewayPayload = []
    ): void
    {
        $this->transactions->newQuery()
            ->whereKey($transactionId)
            ->update([
                'external_payment_id' => $externalReference,
                'status_lookup_id' => $this->resolveCapturedStatus(),
                'payment_metadata' => $gatewayPayload,
                'updated_at' => now(),
            ]);
    }

    public function markAsFailed(int $transactionId, string $reason): void
    {
        $this->transactions->newQuery()
            ->whereKey($transactionId)
            ->update([
                'status_lookup_id' => $this->resolveFailedStatus(),
                'notes' => $reason,
                'updated_at' => now(),
            ]);
    }

    protected function resolveCapturedStatus(): ?int
    {
        // Placeholder: lookup integration pending
        return null;
    }

    protected function resolveFailedStatus(): ?int
    {
        return null;
    }
}
