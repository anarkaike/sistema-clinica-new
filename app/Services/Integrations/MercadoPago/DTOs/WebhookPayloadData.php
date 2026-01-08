<?php

namespace App\Services\Integrations\MercadoPago\DTOs;

use Spatie\LaravelData\Data;

class WebhookPayloadData extends Data
{
    public function __construct(
        public string $type,
        public string $action,
        public ?string $id = null,
        public ?string $liveMode = null,
        public ?string $dateCreated = null,
        public ?int $userId = null,
        public ?string $apiVersion = null,
        public ?array $data = null,
        public ?array $raw = null,
    ) {}

    public static function fromRequest(array $payload): self
    {
        return new self(
            type: $payload['type'] ?? 'unknown',
            action: $payload['action'] ?? 'unknown',
            id: $payload['id'] ?? ($payload['data']['id'] ?? null),
            liveMode: isset($payload['live_mode']) ? ($payload['live_mode'] ? 'true' : 'false') : null,
            dateCreated: $payload['date_created'] ?? null,
            userId: $payload['user_id'] ?? null,
            apiVersion: $payload['api_version'] ?? null,
            data: $payload['data'] ?? null,
            raw: $payload,
        );
    }

    public function isPayment(): bool
    {
        return $this->type === 'payment';
    }

    public function isSubscription(): bool
    {
        return $this->type === 'subscription';
    }

    public function isInvoice(): bool
    {
        return $this->type === 'invoice';
    }

    public function isMerchantOrder(): bool
    {
        return $this->type === 'merchant_order';
    }

    public function getResourceId(): ?string
    {
        return $this->data['id'] ?? $this->id;
    }
}
