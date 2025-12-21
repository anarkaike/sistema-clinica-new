<?php

namespace App\Repositories;

use App\Models\BusinessUnit;
use App\Repositories\Contracts\BusinessUnitRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;

class BusinessUnitRepository implements BusinessUnitRepositoryInterface
{
    public function all()
    {
        return BusinessUnit::query()->paginate();
    }

    public function find($id): ?BusinessUnit
    {
        return BusinessUnit::query()->find($id);
    }

    public function create(array $data): BusinessUnit
    {
        return BusinessUnit::create($data);
    }

    public function update($id, array $data): bool
    {
        return BusinessUnit::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return BusinessUnit::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return BusinessUnit::query();
    }
}
