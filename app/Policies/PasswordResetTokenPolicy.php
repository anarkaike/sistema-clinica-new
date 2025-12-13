<?php

namespace App\Policies;

use App\Models\PasswordResetToken;
use App\Models\User;

class PasswordResetTokenPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, PasswordResetToken $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, PasswordResetToken $model): bool
    {
        return true;
    }

    public function delete(User $user, PasswordResetToken $model): bool
    {
        return true;
    }
}
