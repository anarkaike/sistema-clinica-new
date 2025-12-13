<?php

namespace App\Repositories;

use App\Models\SaleItem;
use App\Repositories\Contracts\SaleItemRepositoryInterface;

class SaleItemRepository implements SaleItemRepositoryInterface
{
    public function all()
    {
        return SaleItem::query()->paginate();
    }

    public function find($id): ?SaleItem
    {
        return SaleItem::query()->find($id);
    }

    public function create(array $data): SaleItem
    {
        return SaleItem::create($data);
    }

    public function update($id, array $data): bool
    {
        return SaleItem::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return SaleItem::query()->whereKey($id)->delete() > 0;
    }
}
