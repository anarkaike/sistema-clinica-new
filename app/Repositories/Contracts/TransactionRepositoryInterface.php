<?php

namespace App\Repositories\Contracts;

use App\Models\Transaction;

interface TransactionRepositoryInterface
{
    public function all();

    public function find($id): ?Transaction;

    public function create(array $data): Transaction;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
