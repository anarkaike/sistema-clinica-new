<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class SalePolicy
{
    use EnforcesTenantOwnership;
}
