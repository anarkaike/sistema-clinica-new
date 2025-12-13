<?php

namespace App\Policies;

use App\Models\JobBatch;
use App\Models\User;

class JobBatchPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, JobBatch $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, JobBatch $model): bool
    {
        return true;
    }

    public function delete(User $user, JobBatch $model): bool
    {
        return true;
    }
}
