<?php

namespace App\Policies;

use App\Models\Migration;
use App\Models\User;

class MigrationPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Migration $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Migration $model): bool
    {
        return true;
    }

    public function delete(User $user, Migration $model): bool
    {
        return true;
    }
}
