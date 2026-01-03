<?php

namespace App\Repositories;

use App\Models\ServicePackageItem;
use App\Repositories\Contracts\ServicePackageItemRepositoryInterface;

class ServicePackageItemRepository implements ServicePackageItemRepositoryInterface
{
    public function all()
    {
        return ServicePackageItem::query()->paginate();
    }

    public function query()
    {
        return ServicePackageItem::query();
    }

    public function find($id): ?ServicePackageItem
    {
        return ServicePackageItem::query()->find($id);
    }

    public function create(array $data): ServicePackageItem
    {
        return ServicePackageItem::create($data);
    }

    public function update($id, array $data): bool
    {
        return ServicePackageItem::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return ServicePackageItem::query()->whereKey($id)->delete() > 0;
    }
}
