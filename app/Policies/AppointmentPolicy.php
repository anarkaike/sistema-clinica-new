<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class AppointmentPolicy
{
    use EnforcesTenantOwnership;
}
