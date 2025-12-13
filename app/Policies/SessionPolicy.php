<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class SessionPolicy
{
    use EnforcesTenantOwnership;
}
