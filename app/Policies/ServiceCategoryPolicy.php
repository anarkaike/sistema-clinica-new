<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ServiceCategoryPolicy
{
    use EnforcesTenantOwnership;
}
