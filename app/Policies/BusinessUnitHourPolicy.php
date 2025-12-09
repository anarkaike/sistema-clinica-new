<?php

namespace App\Policies;

use App\Models\User;
use App\Models\BusinessUnitHour;
use App\Policies\Concerns\EnforcesTenantOwnership;

class BusinessUnitHourPolicy
{
    use EnforcesTenantOwnership;
}
