<?php

namespace App\Repositories\Contracts;

use App\Models\Permission;

interface PermissionRepositoryInterface
{
    public function all();

    public function find($id): ?Permission;

    public function create(array $data): Permission;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
