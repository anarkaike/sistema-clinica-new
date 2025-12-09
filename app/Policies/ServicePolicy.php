<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePolicy
{
    use EnforcesTenantOwnership;
}
