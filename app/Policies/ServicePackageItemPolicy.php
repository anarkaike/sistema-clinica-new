<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ServicePackageItem;

class ServicePackageItemPolicy
{
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, ServicePackageItem $model): bool { return true; }
    public function create(User $user): bool { return true; }
    public function update(User $user, ServicePackageItem $model): bool { return true; }
    public function delete(User $user, ServicePackageItem $model): bool { return true; }
}