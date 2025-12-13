<?php

namespace App\Repositories;

use App\Models\RolePermission;
use App\Repositories\Contracts\RolePermissionRepositoryInterface;

class RolePermissionRepository implements RolePermissionRepositoryInterface
{
    public function all()
    {
        return RolePermission::query()->paginate();
    }

    public function find($id): ?RolePermission
    {
        return RolePermission::query()->find($id);
    }

    public function create(array $data): RolePermission
    {
        return RolePermission::create($data);
    }

    public function update($id, array $data): bool
    {
        return RolePermission::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return RolePermission::query()->whereKey($id)->delete() > 0;
    }
}
