<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePackageItemPolicy
{
    use EnforcesTenantOwnership;
}
