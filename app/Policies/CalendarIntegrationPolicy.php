<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class CalendarIntegrationPolicy
{
    use EnforcesTenantOwnership;
}
