<?php

namespace App\Policies;

use App\Models\User;
use App\Models\PlanModule;

class PlanModulePolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, PlanModule $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, PlanModule $model): bool { return true; }
    public function delete(User $user, PlanModule $model): bool { return true; }
}