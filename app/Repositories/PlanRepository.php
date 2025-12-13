<?php

namespace App\Repositories;

use App\Models\Plan;
use App\Repositories\Contracts\PlanRepositoryInterface;

class PlanRepository implements PlanRepositoryInterface
{
    public function all()
    {
        return Plan::query()->paginate();
    }

    public function find($id): ?Plan
    {
        return Plan::query()->find($id);
    }

    public function create(array $data): Plan
    {
        return Plan::create($data);
    }

    public function update($id, array $data): bool
    {
        return Plan::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Plan::query()->whereKey($id)->delete() > 0;
    }
}
