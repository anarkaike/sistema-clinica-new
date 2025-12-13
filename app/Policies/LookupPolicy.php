<?php

namespace App\Policies;

use App\Models\Lookup;
use App\Models\User;

class LookupPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Lookup $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Lookup $model): bool
    {
        return true;
    }

    public function delete(User $user, Lookup $model): bool
    {
        return true;
    }
}
