<?php

namespace App\Repositories;

use App\Models\Transaction;
use App\Repositories\Contracts\TransactionRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;

class TransactionRepository implements TransactionRepositoryInterface
{
    public function all()
    {
        return Transaction::query()->paginate();
    }

    public function find($id): ?Transaction
    {
        return Transaction::query()->find($id);
    }

    public function create(array $data): Transaction
    {
        return Transaction::create($data);
    }

    public function update($id, array $data): bool
    {
        return Transaction::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Transaction::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return Transaction::query();
    }
}
