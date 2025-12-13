<?php

namespace App\Repositories;

use App\Models\Permission;
use App\Repositories\Contracts\PermissionRepositoryInterface;

class PermissionRepository implements PermissionRepositoryInterface
{
    public function all()
    {
        return Permission::query()->paginate();
    }

    public function find($id): ?Permission
    {
        return Permission::query()->find($id);
    }

    public function create(array $data): Permission
    {
        return Permission::create($data);
    }

    public function update($id, array $data): bool
    {
        return Permission::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Permission::query()->whereKey($id)->delete() > 0;
    }
}
