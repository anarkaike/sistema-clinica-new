<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ServicePackageItem;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePackageItemPolicy
{
    use EnforcesTenantOwnership;
}
