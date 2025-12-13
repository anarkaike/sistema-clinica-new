<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ProfessionalServicePolicy
{
    use EnforcesTenantOwnership;
}
