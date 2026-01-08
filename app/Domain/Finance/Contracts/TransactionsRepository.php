<?php

namespace App\Domain\Finance\Contracts;

use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use Illuminate\Support\Collection;

interface TransactionsRepository
{
    public function findById(int $transactionId): ?array;

    public function findPendingBySale(int $saleId): Collection;

    public function recordPayment(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        array $metadata = []
    ): int;

    public function markAsCaptured(
        int $transactionId,
        ?string $externalReference = null,
        array $gatewayPayload = []
    ): void;

    public function markAsFailed(int $transactionId, string $reason): void;
}
