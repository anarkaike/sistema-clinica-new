<?php

namespace App\Policies;

use App\Models\User;
use App\Models\SaleItem;
use App\Policies\Concerns\EnforcesTenantOwnership;

class SaleItemPolicy
{
    use EnforcesTenantOwnership;
}
