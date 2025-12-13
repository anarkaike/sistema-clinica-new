<?php

namespace App\Repositories;

use App\Models\ServicePackage;
use App\Repositories\Contracts\ServicePackageRepositoryInterface;

class ServicePackageRepository implements ServicePackageRepositoryInterface
{
    public function all()
    {
        return ServicePackage::query()->paginate();
    }

    public function find($id): ?ServicePackage
    {
        return ServicePackage::query()->find($id);
    }

    public function create(array $data): ServicePackage
    {
        return ServicePackage::create($data);
    }

    public function update($id, array $data): bool
    {
        return ServicePackage::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return ServicePackage::query()->whereKey($id)->delete() > 0;
    }
}
