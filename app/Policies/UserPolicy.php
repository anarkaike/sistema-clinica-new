<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class UserPolicy
{
    use EnforcesTenantOwnership;
}
