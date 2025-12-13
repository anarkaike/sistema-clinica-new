<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class SystemNotificationPolicy
{
    use EnforcesTenantOwnership;
}
