<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ApiKeyPolicy
{
    use EnforcesTenantOwnership;
}
