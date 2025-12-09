<?php

namespace App\Policies;

use App\Models\User;
use App\Models\AppointmentIntegration;
use App\Policies\Concerns\EnforcesTenantOwnership;

class AppointmentIntegrationPolicy
{
    use EnforcesTenantOwnership;
}
