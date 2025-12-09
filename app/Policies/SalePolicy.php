<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Sale;
use App\Policies\Concerns\EnforcesTenantOwnership;

class SalePolicy
{
    use EnforcesTenantOwnership;
}
