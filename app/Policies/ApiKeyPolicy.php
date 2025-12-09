<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ApiKey;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ApiKeyPolicy
{
    use EnforcesTenantOwnership;
}
