<?php

namespace App\Repositories\Contracts;

use App\Models\ServicePackage;

interface ServicePackageRepositoryInterface
{
    public function all();

    public function find($id): ?ServicePackage;

    public function create(array $data): ServicePackage;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
