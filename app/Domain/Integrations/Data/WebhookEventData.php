<?php

namespace App\Domain\Integrations\Data;

use Spatie\LaravelData\Data;

class WebhookEventData extends Data
{
    public function __construct(
        public string $provider,
        public string $type,
        public string $externalEventId,
        public array $payload,
        public ?string $externalMessageId = null,
        public ?string $status = null,
        public ?string $occurredAt = null,
    ) {
    }
}

