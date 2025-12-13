<?php

namespace App\Repositories;

use App\Models\BusinessUnitHour;
use App\Repositories\Contracts\BusinessUnitHourRepositoryInterface;

class BusinessUnitHourRepository implements BusinessUnitHourRepositoryInterface
{
    public function all()
    {
        return BusinessUnitHour::query()->paginate();
    }

    public function find($id): ?BusinessUnitHour
    {
        return BusinessUnitHour::query()->find($id);
    }

    public function create(array $data): BusinessUnitHour
    {
        return BusinessUnitHour::create($data);
    }

    public function update($id, array $data): bool
    {
        return BusinessUnitHour::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return BusinessUnitHour::query()->whereKey($id)->delete() > 0;
    }
}
