<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class CalendarIntegrationPolicy
{
    use EnforcesTenantOwnership;

    public function update(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
    {
        return $this->owns($user, $model);
    }
}
