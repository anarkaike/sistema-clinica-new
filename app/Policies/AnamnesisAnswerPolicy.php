<?php

namespace App\Policies;

use App\Models\AnamnesisAnswer;
use App\Models\User;

class AnamnesisAnswerPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, AnamnesisAnswer $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, AnamnesisAnswer $model): bool
    {
        return true;
    }

    public function delete(User $user, AnamnesisAnswer $model): bool
    {
        return true;
    }
}
