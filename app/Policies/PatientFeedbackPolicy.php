<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class PatientFeedbackPolicy
{
    use EnforcesTenantOwnership;
}
