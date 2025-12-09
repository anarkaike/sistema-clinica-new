<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ServiceCategory;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ServiceCategoryPolicy
{
    use EnforcesTenantOwnership;
}
