<?php

namespace App\Policies;

use App\Models\Business;
use App\Models\User;

class BusinessPolicy
{
    /**
     * Users can only view businesses where they have an active membership.
     */
    public function viewAny(User $user): bool
    {
        return $user->memberships()->whereNull('deleted_at')->exists();
    }

    /**
     * Users can only view a business if they have membership in it.
     */
    public function view(User $user, Business $model): bool
    {
        return $user->memberships()
            ->where('business_id', $model->business_id)
            ->whereNull('deleted_at')
            ->exists();
    }

    /**
     * Only allow creating businesses (permission-based, not membership).
     * This should be controlled via roles/permissions, not this policy.
     */
    public function create(User $user): bool
    {
        return true;
    }

    /**
     * Users can only update businesses where they have membership and appropriate role.
     * This should be controlled via roles/permissions, not this policy.
     */
    public function update(User $user, Business $model): bool
    {
        return $user->memberships()
            ->where('business_id', $model->business_id)
            ->whereNull('deleted_at')
            ->exists();
    }

    /**
     * Only business owners/admins should delete.
     * This should be controlled via roles/permissions, not this policy.
     */
    public function delete(User $user, Business $model): bool
    {
        return $user->memberships()
            ->where('business_id', $model->business_id)
            ->whereNull('deleted_at')
            ->exists();
    }
}
