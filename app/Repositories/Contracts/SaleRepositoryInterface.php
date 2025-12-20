<?php

namespace App\Repositories\Contracts;

use App\Models\Sale;
use Illuminate\Database\Eloquent\Builder;

interface SaleRepositoryInterface
{
    public function all();

    public function find($id): ?Sale;

    public function create(array $data): Sale;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): Builder;
}
