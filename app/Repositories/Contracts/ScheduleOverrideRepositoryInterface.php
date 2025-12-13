<?php

namespace App\Repositories\Contracts;

use App\Models\ScheduleOverride;

interface ScheduleOverrideRepositoryInterface
{
    public function all();

    public function find($id): ?ScheduleOverride;

    public function create(array $data): ScheduleOverride;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
