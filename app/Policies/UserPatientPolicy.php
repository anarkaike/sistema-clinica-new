<?php

namespace App\Policies;

use App\Models\User;
use App\Models\UserPatient;
use App\Policies\Concerns\EnforcesTenantOwnership;

class UserPatientPolicy
{
    use EnforcesTenantOwnership;
}
