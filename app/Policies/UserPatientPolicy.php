<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class UserPatientPolicy
{
    use EnforcesTenantOwnership;

    protected function owns(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
    {
        return true;
    }
}
