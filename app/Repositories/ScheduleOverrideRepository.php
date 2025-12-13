<?php

namespace App\Repositories;

use App\Models\ScheduleOverride;
use App\Repositories\Contracts\ScheduleOverrideRepositoryInterface;

class ScheduleOverrideRepository implements ScheduleOverrideRepositoryInterface
{
    public function all()
    {
        return ScheduleOverride::query()->paginate();
    }

    public function find($id): ?ScheduleOverride
    {
        return ScheduleOverride::query()->find($id);
    }

    public function create(array $data): ScheduleOverride
    {
        return ScheduleOverride::create($data);
    }

    public function update($id, array $data): bool
    {
        return ScheduleOverride::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return ScheduleOverride::query()->whereKey($id)->delete() > 0;
    }
}
