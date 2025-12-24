<?php

namespace App\Repositories;

use App\Models\Sale;
use App\Repositories\Contracts\SaleRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;

class SaleRepository implements SaleRepositoryInterface
{
    public function all()
    {
        return Sale::query()->paginate();
    }

    public function find($id): ?Sale
    {
        return Sale::query()->find($id);
    }

    public function create(array $data): Sale
    {
        return Sale::create($data);
    }

    public function update($id, array $data): bool
    {
        return Sale::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Sale::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return Sale::query();
    }
}
