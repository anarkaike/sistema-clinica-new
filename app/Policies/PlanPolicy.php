<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Plan;

class PlanPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, Plan $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, Plan $model): bool { return true; }
    public function delete(User $user, Plan $model): bool { return true; }
}