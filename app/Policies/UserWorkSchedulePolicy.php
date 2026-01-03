<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class UserWorkSchedulePolicy
{
    use EnforcesTenantOwnership;

    public function before($user, $ability)
    {
        \Illuminate\Support\Facades\Log::info('UserWorkSchedulePolicy::before', [
            'user_id' => $user->id,
            'ability' => $ability,
        ]);
    }
}
