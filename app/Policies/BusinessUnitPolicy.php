<?php

namespace App\Policies;

use App\Models\User;
use App\Models\BusinessUnit;
use App\Policies\Concerns\EnforcesTenantOwnership;

class BusinessUnitPolicy
{
    use EnforcesTenantOwnership;
}
