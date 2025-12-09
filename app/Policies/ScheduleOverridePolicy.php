<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ScheduleOverride;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ScheduleOverridePolicy
{
    use EnforcesTenantOwnership;
}
