<?php

namespace App\Repositories\Contracts;

use App\Models\BusinessUnit;
use Illuminate\Database\Eloquent\Builder;

interface BusinessUnitRepositoryInterface
{
    public function all();

    public function find($id): ?BusinessUnit;

    public function create(array $data): BusinessUnit;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): Builder;
}
