<?php

namespace App\Services\Notifications;

use App\Domain\Integrations\Mail\MailerProviderContract;
use App\Domain\Integrations\Mail\ValueObjects\EmailRecipient;
use App\Domain\Integrations\Mail\ValueObjects\SendEmailData;
use App\Models\SystemNotification;
use App\Models\User;
use App\Services\Integrations\EvolutionMessageService;
use App\Services\Telemetry\InsightsRecorder;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class NotificationChannelDispatcher
{
    public function __construct(
        private readonly MailerProviderContract $mailer,
        private readonly EvolutionMessageService $evolutionMessageService,
        private readonly ?NotificationPreferenceResolver $preferenceResolver = null,
        private readonly ?InsightsRecorder $insightsRecorder = null
    ) {
    }

    public function dispatch(SystemNotification $notification): void
    {
        $notification->loadMissing('user');
        $user = $notification->user;

        $this->dispatchEmail($notification, $user);
        $this->dispatchWhatsapp($notification, $user);
    }

    protected function dispatchEmail(SystemNotification $notification, ?User $user): void
    {
        if (! config('notifications.channels.email.enabled', true)) {
            $this->recordInsight($notification, 'skipped_channel_disabled');
            return;
        }

        if (! $user || empty($user->email)) {
            Log::debug('[NotificationChannelDispatcher] Skipping email channel: missing user/email', [
                'notification_id' => $notification->getKey(),
            ]);
            $this->recordInsight($notification, 'skipped_missing_target');

            return;
        }

        if ($this->preferenceResolver && ! $this->preferenceResolver->enabledForNotification($notification, $user->id, 'email')) {
            Log::debug('[NotificationChannelDispatcher] Email disabled by preferences', [
                'notification_id' => $notification->getKey(),
            ]);
            $this->recordInsight($notification, 'skipped_preferences');

            return;
        }

        $template = $this->resolveTemplate($notification);
        $subject = $this->renderTemplate($template['subject'], $notification, $user->name);
        $body = $this->renderTemplate($template['body'], $notification, $user->name);

        $emailData = new SendEmailData(
            from: new EmailRecipient(
                email: (string) config('notifications.email.from.address'),
                name: (string) config('notifications.email.from.name')
            ),
            to: [new EmailRecipient($user->email, $user->name)],
            subject: $subject,
            text: $body
        );

        $response = $this->mailer->sendEmail($emailData);

        if (! $response->successful) {
            Log::warning('[NotificationChannelDispatcher] Email channel failed', [
                'notification_id' => $notification->getKey(),
                'error' => $response->error,
            ]);
            $this->recordInsight($notification, 'failed', [
                'error' => $response->error,
            ], 'high');
            return;
        }

        $this->recordInsight($notification, 'sent', [
            'message_id' => $response->messageId,
        ]);
    }

    protected function dispatchWhatsapp(SystemNotification $notification, ?User $user): void
    {
        $config = config('notifications.channels.whatsapp', []);
        if (! Arr::get($config, 'enabled', false)) {
            return;
        }

        if (! $notification->business_id) {
            $this->recordInsight($notification, 'skipped_missing_business', [], 'info', 'whatsapp');
            return;
        }

        if (! $user) {
            $this->recordInsight($notification, 'skipped_missing_target', [], 'info', 'whatsapp');
            return;
        }

        $phoneAttribute = Arr::get($config, 'phone_attribute', 'phone');
        $rawNumber = data_get($user, $phoneAttribute);
        if (! is_string($rawNumber) || trim($rawNumber) === '') {
            Log::debug('[NotificationChannelDispatcher] Skipping WhatsApp channel: missing user phone', [
                'notification_id' => $notification->getKey(),
                'phone_attribute' => $phoneAttribute,
            ]);
            $this->recordInsight($notification, 'skipped_missing_target', [
                'reason' => 'missing_phone',
            ], 'info', 'whatsapp');
            return;
        }

        $number = $this->formatWhatsappNumber($rawNumber, Arr::get($config, 'country_code'));
        if (! $number) {
            Log::debug('[NotificationChannelDispatcher] Skipping WhatsApp channel: invalid phone format', [
                'notification_id' => $notification->getKey(),
                'raw_number' => $rawNumber,
            ]);
            $this->recordInsight($notification, 'skipped_invalid_target', [], 'info', 'whatsapp');
            return;
        }

        if ($this->preferenceResolver && ! $this->preferenceResolver->enabledForNotification($notification, $user->id, 'whatsapp')) {
            Log::debug('[NotificationChannelDispatcher] WhatsApp disabled by preferences', [
                'notification_id' => $notification->getKey(),
            ]);
            $this->recordInsight($notification, 'skipped_preferences', [], 'info', 'whatsapp');

            return;
        }

        $instance = Arr::get($config, 'instance', config('evolution.default_instance', 'default'));
        if (! $instance) {
            $this->recordInsight($notification, 'skipped_missing_instance', [], 'info', 'whatsapp');
            return;
        }

        $text = $this->buildWhatsappMessage($notification, $user->name);

        try {
            $response = $this->evolutionMessageService->sendText([
                'business_id' => $notification->business_id,
                'instance' => $instance,
                'number' => $number,
                'text' => $text,
                'idempotencyKey' => $this->buildWhatsappIdempotencyKey($notification, $number),
            ]);

            $this->recordInsight($notification, 'sent', [
                'external_id' => $response['externalId'] ?? null,
                'status' => $response['status'] ?? null,
            ], 'info', 'whatsapp');
        } catch (\Throwable $exception) {
            Log::warning('[NotificationChannelDispatcher] WhatsApp channel failed', [
                'notification_id' => $notification->getKey(),
                'error' => $exception->getMessage(),
            ]);
            $this->recordInsight($notification, 'failed', [
                'error' => $exception->getMessage(),
            ], 'high', 'whatsapp');
        }
    }

    protected function resolveTemplate(SystemNotification $notification): array
    {
        $templates = config('notifications.email.templates', []);
        $key = "{$notification->type}.{$notification->subcategory}";

        return $templates[$key]
            ?? $templates[$notification->type] ?? $templates['default'];
    }

    protected function renderTemplate(string $template, SystemNotification $notification, ?string $userName): string
    {
        $replacements = [
            ':name' => $userName ?: 'usuário',
            ':title' => (string) $notification->title,
            ':message' => (string) $notification->message,
        ];

        return strtr($template, $replacements);
    }

    protected function recordInsight(SystemNotification $notification, string $status, array $extra = [], string $severity = 'info', string $channel = 'email'): void
    {
        if (! $this->insightsRecorder) {
            return;
        }

        $this->insightsRecorder->record(
            source: 'notifications',
            type: 'channel_dispatch',
            severity: $severity,
            message: sprintf(
                'Notification %s via %s — status: %s',
                $notification->getKey(),
                $channel,
                $status
            ),
            metadata: array_merge([
                'notification_id' => $notification->getKey(),
                'business_id' => $notification->business_id,
                'user_id' => $notification->user_id,
                'category' => $notification->type,
                'subcategory' => $notification->subcategory,
                'status' => $status,
                'channel' => $channel,
            ], $extra)
        );
    }

    protected function formatWhatsappNumber(string $value, ?string $countryCode): ?string
    {
        $digits = preg_replace('/\D+/', '', $value);
        if (! $digits) {
            return null;
        }

        if ($countryCode) {
            $countryDigits = ltrim(preg_replace('/\D+/', '', $countryCode), '0');
            if ($countryDigits && ! str_starts_with($digits, $countryDigits)) {
                $digits = $countryDigits.$digits;
            }
        }

        return $digits;
    }

    protected function buildWhatsappMessage(SystemNotification $notification, ?string $userName): string
    {
        $name = $userName ?: 'Usuário';
        $title = trim((string) $notification->title);
        $message = trim((string) $notification->message);

        return trim("{$name}, {$title}\n{$message}");
    }

    protected function buildWhatsappIdempotencyKey(SystemNotification $notification, string $number): string
    {
        if ($notification->getKey()) {
            return sprintf('notif-%s-%s', $notification->getKey(), md5($number));
        }

        return Str::uuid()->toString();
    }
}
