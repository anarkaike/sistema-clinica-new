<?php

namespace App\Repositories\Contracts;

use App\Models\Role;
use Illuminate\Database\Eloquent\Builder;

interface RoleRepositoryInterface
{
    public function all();

    public function find($id): ?Role;

    public function create(array $data): Role;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function query(): Builder;
}
