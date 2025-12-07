<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Job;

class JobPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, Job $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, Job $model): bool { return true; }
    public function delete(User $user, Job $model): bool { return true; }
}