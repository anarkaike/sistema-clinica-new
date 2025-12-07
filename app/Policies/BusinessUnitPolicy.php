<?php

namespace App\Policies;

use App\Models\User;
use App\Models\BusinessUnit;

class BusinessUnitPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, BusinessUnit $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, BusinessUnit $model): bool { return true; }
    public function delete(User $user, BusinessUnit $model): bool { return true; }
}