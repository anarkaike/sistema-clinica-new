<?php

namespace App\Policies;

use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;

class UserPolicy
{
    use EnforcesTenantOwnership;
}
