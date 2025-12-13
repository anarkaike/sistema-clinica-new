<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class NotificationSettingPolicy
{
    use EnforcesTenantOwnership;
}
