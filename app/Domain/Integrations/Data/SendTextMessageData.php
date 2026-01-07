<?php

namespace App\Domain\Integrations\Data;

use Illuminate\Support\Str;

class SendTextMessageData
{
    public function __construct(
        public string $number,
        public string $text,
        public ?bool $linkPreview = null,
        public ?int $delay = null,
        public ?array $quoted = null,
        public ?bool $mentionsEveryOne = null,
        public array $mentioned = [],
        public string $idempotencyKey = ''
    ) {
        if ($this->idempotencyKey === '') {
            $this->idempotencyKey = Str::uuid()->toString();
        }
    }

    public static function from(array $payload): self
    {
        return new self(
            number: (string) ($payload['number'] ?? ''),
            text: (string) ($payload['text'] ?? ''),
            linkPreview: isset($payload['linkPreview']) ? (bool) $payload['linkPreview'] : null,
            delay: isset($payload['delay']) ? (int) $payload['delay'] : null,
            quoted: $payload['quoted'] ?? null,
            mentionsEveryOne: isset($payload['mentionsEveryOne']) ? (bool) $payload['mentionsEveryOne'] : null,
            mentioned: is_array($payload['mentioned'] ?? null) ? $payload['mentioned'] : [],
            idempotencyKey: (string) ($payload['idempotencyKey'] ?? '')
        );
    }

    public function toArray(): array
    {
        return array_filter([
            'number' => $this->number,
            'text' => $this->text,
            'linkPreview' => $this->linkPreview,
            'delay' => $this->delay,
            'quoted' => $this->quoted,
            'mentionsEveryOne' => $this->mentionsEveryOne,
            'mentioned' => $this->mentioned,
            'idempotencyKey' => $this->idempotencyKey,
        ], static fn ($value) => $value !== null);
    }
}
