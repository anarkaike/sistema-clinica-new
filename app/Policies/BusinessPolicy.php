<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Business;

class BusinessPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, Business $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, Business $model): bool { return true; }
    public function delete(User $user, Business $model): bool { return true; }
}