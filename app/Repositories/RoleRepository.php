<?php

namespace App\Repositories;

use App\Models\Role;
use App\Repositories\Contracts\RoleRepositoryInterface;
use Illuminate\Database\Eloquent\Builder;

class RoleRepository implements RoleRepositoryInterface
{
    public function all()
    {
        return Role::query()->paginate();
    }

    public function find($id): ?Role
    {
        return Role::query()->find($id);
    }

    public function create(array $data): Role
    {
        return Role::create($data);
    }

    public function update($id, array $data): bool
    {
        return Role::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Role::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return Role::query();
    }
}
