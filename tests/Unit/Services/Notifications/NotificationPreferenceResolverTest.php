<?php

namespace Tests\Unit\Services\Notifications;

use App\Models\NotificationSetting;
use App\Models\SystemNotification;
use App\Services\Notifications\NotificationPreferenceResolver;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class NotificationPreferenceResolverTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_enabled_when_no_setting_found(): void
    {
        $notification = SystemNotification::factory()->create([
            'business_id' => 1,
            'type' => 'appointments',
            'subcategory' => 'booking-created',
        ]);

        $resolver = new NotificationPreferenceResolver();

        $this->assertTrue($resolver->enabledForNotification($notification, null));
    }

    public function test_disabled_by_preferences_json(): void
    {
        $setting = NotificationSetting::factory()->create([
            'business_id' => 1,
            'user_id' => 10,
            'preferences' => [
                'channels' => [
                    'email' => [
                        'appointments' => false,
                        'appointments.booking-created' => false,
                    ],
                    'whatsapp' => [
                        'appointments.booking-created' => false,
                    ],
                ],
            ],
        ]);

        $notification = SystemNotification::factory()->create([
            'business_id' => 1,
            'user_id' => 10,
            'type' => 'appointments',
            'subcategory' => 'booking-created',
        ]);

        $resolver = new NotificationPreferenceResolver();
        $this->assertFalse($resolver->enabledForNotification($notification, $setting->user_id));
        $this->assertFalse($resolver->enabledForNotification($notification, $setting->user_id, 'whatsapp'));
    }

    public function test_falls_back_to_flag_when_no_preferences(): void
    {
        $setting = NotificationSetting::factory()->create([
            'business_id' => 1,
            'user_id' => 10,
            'appointment_reminders' => false,
            'preferences' => null,
        ]);

        $notification = SystemNotification::factory()->create([
            'business_id' => 1,
            'user_id' => 10,
            'type' => 'appointments',
            'subcategory' => 'booking-created',
        ]);

        $resolver = new NotificationPreferenceResolver();
        $this->assertFalse($resolver->enabledForNotification($notification, $setting->user_id));
        config()->set('notifications.channels.whatsapp', [
            'default_flag' => 'msg_alerts',
            'category_flags' => [
                'appointments' => 'appointment_reminders',
            ],
        ]);
        $this->assertFalse($resolver->enabledForNotification($notification, $setting->user_id, 'whatsapp'));
    }

    public function test_default_flag_is_used_as_last_resort(): void
    {
        $setting = NotificationSetting::factory()->create([
            'business_id' => 1,
            'user_id' => 10,
            'email_alerts' => false,
        ]);

        $notification = SystemNotification::factory()->create([
            'business_id' => 1,
            'user_id' => 10,
            'type' => 'system',
            'subcategory' => 'generic',
        ]);

        $resolver = new NotificationPreferenceResolver();
        $this->assertFalse($resolver->enabledForNotification($notification, $setting->user_id));
    }

    public function test_channel_without_configuration_returns_true(): void
    {
        config()->set('notifications.channels.custom', []);
        $notification = SystemNotification::factory()->create([
            'business_id' => 1,
            'user_id' => 10,
            'type' => 'system',
            'subcategory' => 'generic',
        ]);

        $resolver = new NotificationPreferenceResolver();
        $this->assertTrue($resolver->enabledForNotification($notification, $notification->user_id, 'custom'));
    }
}
