<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePackagePolicy
{
    use EnforcesTenantOwnership;
}
