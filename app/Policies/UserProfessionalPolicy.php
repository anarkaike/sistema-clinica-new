<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class UserProfessionalPolicy
{
    use EnforcesTenantOwnership;
}
