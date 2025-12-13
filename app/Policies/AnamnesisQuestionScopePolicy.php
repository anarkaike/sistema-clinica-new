<?php

namespace App\Policies;

use App\Models\AnamnesisQuestionScope;
use App\Models\User;

class AnamnesisQuestionScopePolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, AnamnesisQuestionScope $model): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, AnamnesisQuestionScope $model): bool
    {
        return true;
    }

    public function delete(User $user, AnamnesisQuestionScope $model): bool
    {
        return true;
    }
}
