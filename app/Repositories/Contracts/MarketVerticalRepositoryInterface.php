<?php

namespace App\Repositories\Contracts;

use App\Models\MarketVertical;

interface MarketVerticalRepositoryInterface
{
    public function all();

    public function find($id): ?MarketVertical;

    public function create(array $data): MarketVertical;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
