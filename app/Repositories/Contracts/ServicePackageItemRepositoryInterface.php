<?php

namespace App\Repositories\Contracts;

use App\Models\ServicePackageItem;

interface ServicePackageItemRepositoryInterface
{
    public function all();

    public function find($id): ?ServicePackageItem;

    public function create(array $data): ServicePackageItem;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
