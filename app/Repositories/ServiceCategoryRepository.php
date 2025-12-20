<?php

namespace App\Repositories;

use App\Models\ServiceCategory;
use App\Repositories\Contracts\ServiceCategoryRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;

class ServiceCategoryRepository implements ServiceCategoryRepositoryInterface
{
    public function all()
    {
        return ServiceCategory::query()->paginate();
    }

    public function find($id): ?ServiceCategory
    {
        return ServiceCategory::query()->find($id);
    }

    public function create(array $data): ServiceCategory
    {
        return ServiceCategory::create($data);
    }

    public function update($id, array $data): bool
    {
        return ServiceCategory::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return ServiceCategory::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return ServiceCategory::query();
    }
}
