<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePackagePolicy
{
    use EnforcesTenantOwnership;

    public function viewAny(\App\Models\User $user): bool
    {
        return true;
    }

    public function view(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
    {
        return $this->owns($user, $model);
    }

    public function create(\App\Models\User $user): bool
    {
        $businessId = $this->userBusinessId($user);

        if ($businessId === null) {
            return false;
        }

        return $user->memberships()
            ->where('business_id', $businessId)
            ->exists();
    }

    public function update(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
    {
        return $this->owns($user, $model);
    }

    public function delete(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
    {
        return $this->owns($user, $model);
    }
}
