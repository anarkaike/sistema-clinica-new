<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class PatientPolicy
{
    use EnforcesTenantOwnership;
}
