<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Session;
use App\Policies\Concerns\EnforcesTenantOwnership;

class SessionPolicy
{
    use EnforcesTenantOwnership;
}
