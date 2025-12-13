<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class AppointmentIntegrationPolicy
{
    use EnforcesTenantOwnership;
}
