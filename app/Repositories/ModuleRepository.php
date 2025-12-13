<?php

namespace App\Repositories;

use App\Models\Module;
use App\Repositories\Contracts\ModuleRepositoryInterface;

class ModuleRepository implements ModuleRepositoryInterface
{
    public function all()
    {
        return Module::query()->paginate();
    }

    public function find($id): ?Module
    {
        return Module::query()->find($id);
    }

    public function create(array $data): Module
    {
        return Module::create($data);
    }

    public function update($id, array $data): bool
    {
        return Module::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Module::query()->whereKey($id)->delete() > 0;
    }
}
