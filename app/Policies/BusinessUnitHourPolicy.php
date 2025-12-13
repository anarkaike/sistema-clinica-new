<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class BusinessUnitHourPolicy
{
    use EnforcesTenantOwnership;
}
