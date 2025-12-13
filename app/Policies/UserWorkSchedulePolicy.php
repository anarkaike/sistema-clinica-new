<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class UserWorkSchedulePolicy
{
    use EnforcesTenantOwnership;
}
