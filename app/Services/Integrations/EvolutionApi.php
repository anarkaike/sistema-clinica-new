<?php

namespace App\Services\Integrations;

use Illuminate\Support\Facades\Http;

class EvolutionApi
{
    protected int $businessId;

    public function __construct(int $businessId)
    {
        $this->businessId = $businessId;
    }

    public function messageSendText(string $instance, array $payload, string $idempotencyKey): array
    {
        $baseUrl = rtrim((string) config('evolution.base_url', ''), '/');
        $times = (int) config('evolution.retry.times', 0);
        $sleep = (int) config('evolution.retry.sleep', 0);
        $timeout = (int) config('evolution.timeout', 10);
        $idHeader = (string) config('evolution.idempotency.header', 'X-Idempotency-Key');
        $token = (string) config('evolution.default_token', '');

        $client = Http::timeout($timeout)
            ->withHeaders([
                'X-Business-Id' => (string) $this->businessId,
                $idHeader => $idempotencyKey,
                'apikey' => $token,
            ]);
        $body = [
            'instance' => $instance,
            'number' => $payload['number'] ?? '',
            'text' => $payload['text'] ?? '',
        ];
        $attempts = max(0, $times);
        $response = null;
        for ($i = 0; $i <= $attempts; $i++) {
            $response = $client->post($baseUrl.'/api/messages/text', $body);
            if ($response->successful()) {
                break;
            }
            if ($i < $attempts) {
                usleep((int) ($sleep * 1000));
            }
        }

        return (array) ($response?->json() ?? []);
    }

    public function messageSendMedia(string $instance, array $payload, string $idempotencyKey): array
    {
        $baseUrl = rtrim((string) config('evolution.base_url', ''), '/');
        $times = (int) config('evolution.retry.times', 0);
        $sleep = (int) config('evolution.retry.sleep', 0);
        $timeout = (int) config('evolution.timeout', 10);
        $idHeader = (string) config('evolution.idempotency.header', 'X-Idempotency-Key');
        $token = (string) config('evolution.default_token', '');

        $client = Http::timeout($timeout)
            ->withHeaders([
                'X-Business-Id' => (string) $this->businessId,
                $idHeader => $idempotencyKey,
                'apikey' => $token,
            ]);
        $body = [
            'instance' => $instance,
            'number' => $payload['number'] ?? '',
            'mediatype' => $payload['mediatype'] ?? '',
            'mimetype' => $payload['mimetype'] ?? '',
            'caption' => $payload['caption'] ?? '',
            'media' => $payload['media'] ?? '',
            'fileName' => $payload['fileName'] ?? '',
        ];
        $attempts = max(0, $times);
        $response = null;
        for ($i = 0; $i <= $attempts; $i++) {
            $response = $client->post($baseUrl.'/api/messages/media', $body);
            if ($response->successful()) {
                break;
            }
            if ($i < $attempts) {
                usleep((int) ($sleep * 1000));
            }
        }

        return (array) ($response?->json() ?? []);
    }

    public function messageSendWhatsAppAudio(string $instance, array $payload): array
    {
        $baseUrl = rtrim((string) config('evolution.base_url', ''), '/');
        $timeout = (int) config('evolution.timeout', 10);
        $token = (string) config('evolution.default_token', '');

        $client = Http::timeout($timeout)
            ->withHeaders([
                'X-Business-Id' => (string) $this->businessId,
                'apikey' => $token,
            ]);

        $body = [
            'number' => $payload['number'] ?? '',
            'audio' => $payload['audio'] ?? '',
            'delay' => $payload['delay'] ?? null,
            'encoding' => $payload['encoding'] ?? null,
        ];

        $response = $client->post($baseUrl.'/message/sendWhatsAppAudio/'.$instance, $body);

        return (array) ($response?->json() ?? []);
    }
}
