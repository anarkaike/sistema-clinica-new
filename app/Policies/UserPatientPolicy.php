<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class UserPatientPolicy
{
    use EnforcesTenantOwnership;
}
