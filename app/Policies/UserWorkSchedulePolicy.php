<?php

namespace App\Policies;

use App\Models\User;
use App\Models\UserWorkSchedule;

class UserWorkSchedulePolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, UserWorkSchedule $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, UserWorkSchedule $model): bool { return true; }
    public function delete(User $user, UserWorkSchedule $model): bool { return true; }
}