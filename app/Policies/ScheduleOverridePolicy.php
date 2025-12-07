<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ScheduleOverride;

class ScheduleOverridePolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, ScheduleOverride $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, ScheduleOverride $model): bool { return true; }
    public function delete(User $user, ScheduleOverride $model): bool { return true; }
}