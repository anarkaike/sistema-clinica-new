<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ServicePackage;

class ServicePackagePolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, ServicePackage $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, ServicePackage $model): bool { return true; }
    public function delete(User $user, ServicePackage $model): bool { return true; }
}