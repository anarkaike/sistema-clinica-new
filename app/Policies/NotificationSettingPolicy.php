<?php

namespace App\Policies;

use App\Models\User;
use App\Models\NotificationSetting;
use App\Policies\Concerns\EnforcesTenantOwnership;

class NotificationSettingPolicy
{
    use EnforcesTenantOwnership;
}
