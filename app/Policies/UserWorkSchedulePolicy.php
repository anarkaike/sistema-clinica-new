<?php

namespace App\Policies;

use App\Models\User;
use App\Models\UserWorkSchedule;
use App\Policies\Concerns\EnforcesTenantOwnership;

class UserWorkSchedulePolicy
{
    use EnforcesTenantOwnership;
}
