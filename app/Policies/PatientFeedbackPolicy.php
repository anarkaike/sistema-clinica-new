<?php

namespace App\Policies;

use App\Models\User;
use App\Models\PatientFeedback;
use App\Policies\Concerns\EnforcesTenantOwnership;

class PatientFeedbackPolicy
{
    use EnforcesTenantOwnership;
}
