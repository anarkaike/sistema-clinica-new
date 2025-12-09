<?php

namespace App\Policies;

use App\Models\User;
use App\Models\SystemNotification;
use App\Policies\Concerns\EnforcesTenantOwnership;

class SystemNotificationPolicy
{
    use EnforcesTenantOwnership;
}
