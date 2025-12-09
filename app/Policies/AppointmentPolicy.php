<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Appointment;
use App\Policies\Concerns\EnforcesTenantOwnership;

class AppointmentPolicy
{
    use EnforcesTenantOwnership;
}
