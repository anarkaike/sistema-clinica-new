<?php

namespace App\Policies;

use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;

class UserWorkSchedulePolicy
{
    use EnforcesTenantOwnership;
}
