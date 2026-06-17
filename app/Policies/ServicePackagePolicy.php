<?php

namespace App\Policies;

use App\Models\ServicePackage;
use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePackagePolicy
{
    use EnforcesTenantOwnership;

    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, ServicePackage $model): bool
    {
        return $this->owns($user, $model);
    }

    public function create(User $user): bool
    {
        $businessId = $this->userBusinessId($user);

        if ($businessId === null) {
            return false;
        }

        return $user->memberships()
            ->where('business_id', $businessId)
            ->exists();
    }

    public function update(User $user, ServicePackage $model): bool
    {
        return $this->owns($user, $model);
    }

    public function delete(User $user, ServicePackage $model): bool
    {
        return $this->owns($user, $model);
    }
}
