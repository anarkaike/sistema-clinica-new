<?php

namespace App\Repositories\Contracts;

use App\Models\RolePermission;

interface RolePermissionRepositoryInterface
{
    public function all();

    public function find($id): ?RolePermission;

    public function create(array $data): RolePermission;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
