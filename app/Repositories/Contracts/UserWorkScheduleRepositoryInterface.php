<?php

namespace App\Repositories\Contracts;

use App\Models\UserWorkSchedule;

interface UserWorkScheduleRepositoryInterface
{
    public function all();

    public function find($id): ?UserWorkSchedule;

    public function create(array $data): UserWorkSchedule;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
