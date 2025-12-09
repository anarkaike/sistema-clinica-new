<?php

namespace App\Policies;

use App\Models\User;
use App\Models\RolePermission;
use App\Policies\Concerns\EnforcesTenantOwnership;

class RolePermissionPolicy
{
    use EnforcesTenantOwnership;
}
