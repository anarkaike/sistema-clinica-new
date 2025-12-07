<?php

namespace App\Policies;

use App\Models\User;
use App\Models\AnamnesisQuestion;

class AnamnesisQuestionPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, AnamnesisQuestion $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, AnamnesisQuestion $model): bool { return true; }
    public function delete(User $user, AnamnesisQuestion $model): bool { return true; }
}