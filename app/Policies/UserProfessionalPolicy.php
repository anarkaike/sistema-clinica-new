<?php

namespace App\Policies;

use App\Models\User;
use App\Models\UserProfessional;
use App\Policies\Concerns\EnforcesTenantOwnership;

class UserProfessionalPolicy
{
    use EnforcesTenantOwnership;
}
