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

    private function createBusiness(): \App\Models\Business
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        return \App\Models\Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
    }

    public function test_enabled_when_no_setting_found(): void
    {
        $business = $this->createBusiness();

        $notification = SystemNotification::factory()->create([
            'business_id' => $business->business_id,
            'type' => 'appointments',
        ]);

        $resolver = new NotificationPreferenceResolver();

        $this->assertTrue($resolver->enabledForNotification($notification, null));
    }

    public function test_disabled_by_preferences_json(): void
    {
        $business = $this->createBusiness();
        $user = \App\Models\User::factory()->create();

        $setting = NotificationSetting::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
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
            'business_id' => $business->business_id,
            'user_id' => $user->id,
            'type' => 'appointments',
        ]);

        $resolver = new NotificationPreferenceResolver();
        // Sem subcategory, verifica apenas o tipo 'appointments' que está configurado como false
        $this->assertFalse($resolver->enabledForNotification($notification, $setting->user_id));
    }

    public function test_falls_back_to_flag_when_no_preferences(): void
    {
        $business = $this->createBusiness();
        $user = \App\Models\User::factory()->create();

        $setting = NotificationSetting::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
            'appointment_reminders' => false,
            'preferences' => null,
        ]);

        $notification = SystemNotification::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
            'type' => 'appointments',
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
        $business = $this->createBusiness();
        $user = \App\Models\User::factory()->create();

        $setting = NotificationSetting::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
            'email_alerts' => false,
        ]);

        $notification = SystemNotification::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
            'type' => 'system',
        ]);

        $resolver = new NotificationPreferenceResolver();
        $this->assertFalse($resolver->enabledForNotification($notification, $setting->user_id));
    }

    public function test_channel_without_configuration_returns_true(): void
    {
        $business = $this->createBusiness();
        $user = \App\Models\User::factory()->create();

        config()->set('notifications.channels.custom', []);
        $notification = SystemNotification::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
            'type' => 'system',
        ]);

        $resolver = new NotificationPreferenceResolver();
        $this->assertTrue($resolver->enabledForNotification($notification, $notification->user_id, 'custom'));
    }
}
