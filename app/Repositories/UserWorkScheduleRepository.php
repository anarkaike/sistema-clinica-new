<?php

namespace App\Repositories;

use App\Models\UserWorkSchedule;
use App\Repositories\Contracts\UserWorkScheduleRepositoryInterface;

class UserWorkScheduleRepository implements UserWorkScheduleRepositoryInterface
{
    public function all()
    {
        return UserWorkSchedule::query()->paginate();
    }

    public function find($id): ?UserWorkSchedule
    {
        return UserWorkSchedule::query()->find($id);
    }

    public function create(array $data): UserWorkSchedule
    {
        return UserWorkSchedule::create($data);
    }

    public function update($id, array $data): bool
    {
        return UserWorkSchedule::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return UserWorkSchedule::query()->whereKey($id)->delete() > 0;
    }
}
