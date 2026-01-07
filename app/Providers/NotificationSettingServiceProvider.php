<?php

namespace App\Providers;

use App\Models\NotificationSetting;
use App\Observers\NotificationSettingObserver;
use Illuminate\Support\ServiceProvider;

class NotificationSettingServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        NotificationSetting::observe(NotificationSettingObserver::class);
    }
}
