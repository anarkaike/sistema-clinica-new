<?php

namespace App\Policies;

use App\Models\User;
use App\Models\UserProfessional;

class UserProfessionalPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, UserProfessional $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, UserProfessional $model): bool { return true; }
    public function delete(User $user, UserProfessional $model): bool { return true; }
}