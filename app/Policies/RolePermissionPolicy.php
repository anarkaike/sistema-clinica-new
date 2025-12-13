<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class RolePermissionPolicy
{
    use EnforcesTenantOwnership;
}
