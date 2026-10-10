<?php

namespace App\Policies;

use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;

class UserPolicy
{
    use EnforcesTenantOwnership;

    /**
     * Users can view other users within their business.
     * Trait default: viewAny allows access if user has a businessId.
     */
    public function viewAny(User $user): bool
    {
        return $this->userBusinessId($user) !== null;
    }

    /**
     * Users can only view other users in the same business (tenant).
     */
    public function view(User $user, User $model): bool
    {
        return $this->owns($user, $model);
    }

    /**
     * Users can create other users within their business.
     */
    public function create(User $user): bool
    {
        return $this->userBusinessId($user) !== null;
    }

    /**
     * Users can only update users in the same business.
     */
    public function update(User $user, User $model): bool
    {
        return $this->owns($user, $model);
    }

    /**
     * Users can only delete users in the same business.
     */
    public function delete(User $user, User $model): bool
    {
        return $this->owns($user, $model);
    }
}
