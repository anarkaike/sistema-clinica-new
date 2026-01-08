<?php

namespace Tests\Unit\Services\Notifications;

use App\Domain\Integrations\Mail\MailerProviderContract;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\SystemNotification;
use App\Models\User;
use App\Services\Integrations\EvolutionMessageService;
use App\Services\Notifications\NotificationChannelDispatcher;
use App\Services\Notifications\NotificationPreferenceResolver;
use App\Services\Telemetry\InsightsRecorder;
use Tests\Concerns\RefreshesPostgresDatabase;
use Mockery;
use Tests\TestCase;

class NotificationChannelDispatcherTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function tearDown(): void
    {
        Mockery::close();
        parent::tearDown();
    }

    public function test_dispatch_whatsapp_sends_message_when_enabled(): void
    {
        config()->set('notifications.channels.email.enabled', false);
        config()->set('notifications.channels.whatsapp', [
            'enabled' => true,
            'instance' => 'default',
            'phone_attribute' => 'phone',
            'country_code' => '55',
            'default_flag' => 'msg_alerts',
            'category_flags' => [
                'appointments' => 'appointment_reminders',
            ],
        ]);

        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create([
            'business_id' => $business->business_id,
            'phone' => '11 99999-8888',
        ]);
        $notification = SystemNotification::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_id' => $user->id,
            'type' => 'appointments',
            'subcategory' => 'booking-created',
        ]);

        $mailer = Mockery::mock(MailerProviderContract::class);
        $evolution = Mockery::mock(EvolutionMessageService::class);
        $preferenceResolver = Mockery::mock(NotificationPreferenceResolver::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $preferenceResolver->shouldReceive('enabledForNotification')
            ->once()
            ->with($notification, $user->id, 'whatsapp')
            ->andReturn(true);

        $evolution->shouldReceive('sendText')
            ->once()
            ->with(Mockery::on(function (array $payload) {
                return $payload['number'] === '5511999998888'
                    && $payload['business_id'] !== null
                    && str_starts_with($payload['idempotencyKey'], 'notif-');
            }))
            ->andReturn([
                'externalId' => 'ext-123',
                'status' => 'SENT',
            ]);

        $insights->shouldReceive('record')
            ->once()
            ->withArgs(function ($source, $type, $severity, $message, array $metadata) use ($notification) {
                return $source === 'notifications'
                    && $metadata['notification_id'] === $notification->getKey()
                    && $metadata['channel'] === 'whatsapp'
                    && $metadata['status'] === 'sent';
            });

        $dispatcher = new NotificationChannelDispatcher(
            $mailer,
            $evolution,
            $preferenceResolver,
            $insights
        );

        $dispatcher->dispatch($notification);
    }

    public function test_dispatch_whatsapp_skips_when_missing_phone(): void
    {
        config()->set('notifications.channels.email.enabled', false);
        config()->set('notifications.channels.whatsapp.enabled', true);

        $business = Business::factory()->create();
        $user = User::factory()->create([
            'business_id' => $business->business_id,
            'phone' => null,
        ]);
        $notification = SystemNotification::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
        ]);

        $mailer = Mockery::mock(MailerProviderContract::class);
        $evolution = Mockery::mock(EvolutionMessageService::class);
        $preferenceResolver = Mockery::mock(NotificationPreferenceResolver::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $evolution->shouldNotReceive('sendText');
        $preferenceResolver->shouldNotReceive('enabledForNotification');

        $insights->shouldReceive('record')
            ->once()
            ->withArgs(fn ($source, $type, $severity, $message, array $metadata) => $metadata['status'] === 'skipped_missing_target');

        $dispatcher = new NotificationChannelDispatcher(
            $mailer,
            $evolution,
            $preferenceResolver,
            $insights
        );

        $dispatcher->dispatch($notification);
    }

    public function test_dispatch_whatsapp_skips_when_preferences_disabled(): void
    {
        config()->set('notifications.channels.email.enabled', false);
        config()->set('notifications.channels.whatsapp.enabled', true);

        $business = Business::factory()->create();
        $user = User::factory()->create([
            'business_id' => $business->business_id,
            'phone' => '11 99999-8888',
        ]);
        $notification = SystemNotification::factory()->create([
            'business_id' => $business->business_id,
            'user_id' => $user->id,
        ]);

        $mailer = Mockery::mock(MailerProviderContract::class);
        $evolution = Mockery::mock(EvolutionMessageService::class);
        $preferenceResolver = Mockery::mock(NotificationPreferenceResolver::class);
        $insights = Mockery::mock(InsightsRecorder::class);

        $preferenceResolver->shouldReceive('enabledForNotification')
            ->once()
            ->with($notification, $user->id, 'whatsapp')
            ->andReturn(false);

        $evolution->shouldNotReceive('sendText');

        $insights->shouldReceive('record')
            ->once()
            ->withArgs(fn ($source, $type, $severity, $message, array $metadata) => $metadata['status'] === 'skipped_preferences');

        $dispatcher = new NotificationChannelDispatcher(
            $mailer,
            $evolution,
            $preferenceResolver,
            $insights
        );

        $dispatcher->dispatch($notification);
    }
}
