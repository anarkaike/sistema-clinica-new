<?php

namespace App\Repositories\Contracts;

use App\Models\BusinessUnitHour;

interface BusinessUnitHourRepositoryInterface
{
    public function all();

    public function find($id): ?BusinessUnitHour;

    public function create(array $data): BusinessUnitHour;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
