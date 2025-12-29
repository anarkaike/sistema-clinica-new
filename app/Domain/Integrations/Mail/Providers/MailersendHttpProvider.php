<?php

namespace App\Domain\Integrations\Mail\Providers;

use App\Domain\Integrations\Mail\MailerProviderContract;
use App\Domain\Integrations\Mail\ValueObjects\Attachment;
use App\Domain\Integrations\Mail\ValueObjects\EmailRecipient;
use App\Domain\Integrations\Mail\ValueObjects\PersonalizationData;
use App\Domain\Integrations\Mail\ValueObjects\SendEmailData;
use App\Domain\Integrations\Mail\ValueObjects\SendEmailResponse;
use Illuminate\Http\Client\Factory as HttpFactory;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Arr;
use Illuminate\Support\Collection;

class MailersendHttpProvider implements MailerProviderContract
{
    public function __construct(
        private readonly HttpFactory $http,
        private readonly string $apiKey,
        private readonly string $baseUrl = 'https://api.mailersend.com/v1/',
        private readonly int $timeoutSeconds = 10,
    ) {
    }

    public function sendEmail(SendEmailData $payload): SendEmailResponse
    {
        $url = rtrim($this->baseUrl, '/').'/email';
        $body = $this->buildRequestBody($payload);

        try {
            $response = $this->http->withOptions([
                'timeout' => $this->timeoutSeconds,
            ])
                ->acceptJson()
                ->asJson()
                ->withToken($this->apiKey)
                ->post($url, $body);

            return $this->mapResponse($response);
        } catch (\Throwable $exception) {
            return new SendEmailResponse(
                successful: false,
                error: $exception->getMessage(),
            );
        }
    }

    private function buildRequestBody(SendEmailData $payload): array
    {
        return array_filter([
            'from' => $this->recipientToArray($payload->from),
            'to' => $this->recipientsToArray($payload->to),
            'cc' => $this->recipientsToArray($payload->cc),
            'bcc' => $this->recipientsToArray($payload->bcc),
            'reply_to' => $payload->replyTo ? $this->recipientToArray($payload->replyTo) : null,
            'subject' => $payload->subject,
            'text' => $payload->text,
            'html' => $payload->html,
            'template_id' => $payload->templateId,
            'tags' => $payload->tags ?: null,
            'personalization' => $this->personalizationsToArray($payload->personalizations),
            'send_at' => $payload->sendAt,
            'precedence_bulk' => $payload->precedenceBulk,
            'in_reply_to' => $payload->inReplyTo,
            'references' => $payload->references ?: null,
            'settings' => $payload->settings ?: null,
            'headers' => $this->headersToArray($payload->headers),
            'list_unsubscribe' => $payload->listUnsubscribe ?: null,
            'attachments' => $this->attachmentsToArray($payload->attachments),
        ], static fn ($value) => ! is_null($value) && $value !== []);
    }

    private function mapResponse(Response $response): SendEmailResponse
    {
        $successful = $response->successful();
        $json = $response->json();

        return new SendEmailResponse(
            successful: $successful,
            messageId: Arr::get($json, 'message_id'),
            rawResponse: $response->body(),
            error: $successful ? null : $response->body()
        );
    }

    /**
     * @param  EmailRecipient[]  $recipients
     */
    private function recipientsToArray(array $recipients): array
    {
        return Collection::make($recipients)
            ->map(fn (EmailRecipient $recipient) => $this->recipientToArray($recipient))
            ->all();
    }

    private function recipientToArray(EmailRecipient $recipient): array
    {
        return array_filter([
            'email' => $recipient->email,
            'name' => $recipient->name,
        ], static fn ($value) => filled($value));
    }

    /**
     * @param  PersonalizationData[]  $personalizations
     */
    private function personalizationsToArray(array $personalizations): array
    {
        return Collection::make($personalizations)
            ->map(fn (PersonalizationData $data) => [
                'email' => $data->email,
                'data' => $data->data,
            ])
            ->all();
    }

    private function attachmentsToArray(array $attachments): array
    {
        return Collection::make($attachments)
            ->map(fn (Attachment $attachment) => array_filter([
                'filename' => $attachment->filename,
                'content' => $attachment->contentBase64,
                'disposition' => $attachment->disposition,
                'id' => $attachment->id,
            ], static fn ($value) => filled($value)))
            ->all();
    }

    private function headersToArray(array $headers): array
    {
        return Collection::make($headers)
            ->filter(fn ($value) => filled($value))
            ->map(fn ($value, $key) => [
                'name' => $key,
                'value' => $value,
            ])
            ->values()
            ->all();
    }
}
