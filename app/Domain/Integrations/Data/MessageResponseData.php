<?php

namespace App\Domain\Integrations\Data;

class MessageResponseData
{
    public function __construct(
        public string $externalId,
        public string $status,
        public ?string $timestamp,
        public array $raw = []
    ) {
    }

    public function toArray(): array
    {
        return [
            'externalId' => $this->externalId,
            'status' => $this->status,
            'timestamp' => $this->timestamp,
            'raw' => $this->raw,
        ];
    }
}
