<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class SaleItemPolicy
{
    use EnforcesTenantOwnership;
}
