<?php

namespace App\Repositories\Contracts;

use App\Models\Module;

interface ModuleRepositoryInterface
{
    public function all();

    public function find($id): ?Module;

    public function create(array $data): Module;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
