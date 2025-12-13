<?php

namespace App\Policies;

use App\Models\CacheLock;
use App\Models\User;

class CacheLockPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, CacheLock $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, CacheLock $model): bool
    {
        return true;
    }

    public function delete(User $user, CacheLock $model): bool
    {
        return true;
    }
}
