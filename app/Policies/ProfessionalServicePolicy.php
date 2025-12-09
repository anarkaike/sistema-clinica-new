<?php

namespace App\Policies;

use App\Models\User;
use App\Models\ProfessionalService;
use App\Policies\Concerns\EnforcesTenantOwnership;

class ProfessionalServicePolicy
{
    use EnforcesTenantOwnership;
}
