<?php

namespace App\Policies;

use App\Models\ApiKey;
use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ApiKeyPolicy
{
    use EnforcesTenantOwnership;

    public function restore(User $user, ApiKey $apiKey): bool
    {
        return $this->owns($user, $apiKey);
    }

    public function forceDelete(User $user, ApiKey $apiKey): bool
    {
        return $this->owns($user, $apiKey);
    }
}
