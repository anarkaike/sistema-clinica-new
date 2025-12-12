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
        $res = Http::withHeaders([
            'X-Business-Id'     => (string) $this->businessId,
            'Idempotency-Key'   => $idempotencyKey,
        ])->post('https://evolution.example/api/messages/text', [
            'instance'          => $instance,
            'number'            => $payload['number'] ?? '',
            'text'              => $payload['text'] ?? '',
        ]);
        return $res->json();
    }

    public function messageSendMedia(string $instance, array $payload, string $idempotencyKey): array
    {
        $res = Http::withHeaders([
            'X-Business-Id' => (string) $this->businessId,
            'Idempotency-Key' => $idempotencyKey,
        ])->post('https://evolution.example/api/messages/media', [
            'instance'          => $instance,
            'number'            => $payload['number'] ?? '',
            'mediaUrl'          => $payload['mediaUrl'] ?? '',
            'caption'           => $payload['caption'] ?? '',
        ]);
        return $res->json();
    }
}

