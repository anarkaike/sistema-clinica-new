<?php

namespace App\Policies;

use App\Models\FailedJob;
use App\Models\User;

class FailedJobPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, FailedJob $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, FailedJob $model): bool
    {
        return true;
    }

    public function delete(User $user, FailedJob $model): bool
    {
        return true;
    }
}
