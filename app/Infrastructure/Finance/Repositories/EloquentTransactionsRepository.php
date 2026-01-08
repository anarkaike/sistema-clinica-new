<?php

namespace App\Infrastructure\Finance\Repositories;

use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Domain\Finance\Entities\Transaction;

class EloquentTransactionsRepository implements TransactionsRepository
{
    public function capturePayment(Transaction $transaction): void
    {
        // TODO: persist transaction capture status.
    }

    public function findByExternalId(string $externalId): ?Transaction
    {
        // TODO: retrieve transaction by external gateway ID.
        return null;
    }
}
