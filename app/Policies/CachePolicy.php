<?php

namespace App\Policies;

use App\Models\Cache;
use App\Models\User;

class CachePolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Cache $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Cache $model): bool
    {
        return true;
    }

    public function delete(User $user, Cache $model): bool
    {
        return true;
    }
}
