<?php

namespace App\Services\Notifications;

use App\Models\NotificationSetting;
use App\Models\SystemNotification;
use Illuminate\Support\Arr;

class NotificationPreferenceResolver
{
    public function enabledForNotification(SystemNotification $notification, ?int $userId, string $channel = 'email'): bool
    {
        $channelConfig = config("notifications.channels.{$channel}", []);
        if ($channelConfig === []) {
            return true;
        }

        $flagName = Arr::get(
            $channelConfig,
            "category_flags.{$notification->type}",
            Arr::get($channelConfig, 'default_flag')
        );

        $setting = $this->resolveSetting($notification, $userId);
        if (! $setting) {
            return true;
        }

        $channelPrefs = Arr::get($setting->preferences, "channels.{$channel}", []);
        $key = "{$notification->type}.{$notification->subcategory}";

        if (array_key_exists($key, $channelPrefs)) {
            return (bool) $channelPrefs[$key];
        }

        if (array_key_exists($notification->type, $channelPrefs)) {
            return (bool) $channelPrefs[$notification->type];
        }

        if ($flagName && isset($setting->{$flagName})) {
            return (bool) $setting->{$flagName};
        }

        $defaultFlag = Arr::get($channelConfig, 'default_flag');
        if ($defaultFlag && isset($setting->{$defaultFlag})) {
            return (bool) $setting->{$defaultFlag};
        }

        return true;
    }

    protected function resolveSetting(SystemNotification $notification, ?int $userId): ?NotificationSetting
    {
        if ($userId) {
            $userSetting = NotificationSetting::query()
                ->where('business_id', $notification->business_id)
                ->where('user_id', $userId)
                ->first();
            if ($userSetting) {
                return $userSetting;
            }
        }

        if ($notification->business_unit_id) {
            $unitSetting = NotificationSetting::query()
                ->where('business_id', $notification->business_id)
                ->whereNull('user_id')
                ->where('business_unit_id', $notification->business_unit_id)
                ->first();
            if ($unitSetting) {
                return $unitSetting;
            }
        }

        return NotificationSetting::query()
            ->where('business_id', $notification->business_id)
            ->whereNull('user_id')
            ->whereNull('business_unit_id')
            ->first();
    }
}
