<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ApiKey;

class ApiKeyPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, ApiKey $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, ApiKey $model): bool { return true; }
    public function delete(User $user, ApiKey $model): bool { return true; }
}