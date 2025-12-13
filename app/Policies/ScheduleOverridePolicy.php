<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ScheduleOverridePolicy
{
    use EnforcesTenantOwnership;
}
