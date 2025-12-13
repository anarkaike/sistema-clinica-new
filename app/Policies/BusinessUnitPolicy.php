<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class BusinessUnitPolicy
{
    use EnforcesTenantOwnership;
}
