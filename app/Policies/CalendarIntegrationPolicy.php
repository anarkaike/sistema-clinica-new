<?php

namespace App\Policies;

use App\Models\User;
use App\Models\CalendarIntegration;
use App\Policies\Concerns\EnforcesTenantOwnership;

class CalendarIntegrationPolicy
{
    use EnforcesTenantOwnership;
}
