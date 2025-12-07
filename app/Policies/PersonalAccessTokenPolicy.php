<?php

namespace App\Policies;

use App\Models\User;
use App\Models\PersonalAccessToken;

class PersonalAccessTokenPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, PersonalAccessToken $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, PersonalAccessToken $model): bool { return true; }
    public function delete(User $user, PersonalAccessToken $model): bool { return true; }
}