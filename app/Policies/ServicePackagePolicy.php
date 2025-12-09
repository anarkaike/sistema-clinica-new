<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ServicePackage;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePackagePolicy
{
    use EnforcesTenantOwnership;
}
