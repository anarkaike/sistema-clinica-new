<?php

namespace App\Repositories\Contracts;

use App\Models\SaleItem;

interface SaleItemRepositoryInterface
{
    public function all();

    public function find($id): ?SaleItem;

    public function create(array $data): SaleItem;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
