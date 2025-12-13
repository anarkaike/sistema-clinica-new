<?php

namespace App\Repositories;

use App\Models\PlanModule;
use App\Repositories\Contracts\PlanModuleRepositoryInterface;

class PlanModuleRepository implements PlanModuleRepositoryInterface
{
    public function all()
    {
        return PlanModule::query()->paginate();
    }

    public function find($id): ?PlanModule
    {
        return PlanModule::query()->find($id);
    }

    public function create(array $data): PlanModule
    {
        return PlanModule::create($data);
    }

    public function update($id, array $data): bool
    {
        return PlanModule::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return PlanModule::query()->whereKey($id)->delete() > 0;
    }
}
