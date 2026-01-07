<?php

namespace App\Domain\Integrations\Data;

use Illuminate\Support\Str;

class SendMediaMessageData
{
    public function __construct(
        public string $number,
        public string $mediatype,
        public string $mimetype,
        public string $caption,
        public string $media,
        public string $fileName,
        public ?bool $linkPreview = null,
        public ?int $delay = null,
        public ?array $quoted = null,
        public ?bool $mentionsEveryOne = null,
        public array $mentioned = [],
        public string $idempotencyKey = ''
    ) {
    }

    public static function from(array $payload): self
    {
        return new self(
            number: (string) ($payload['number'] ?? ''),
            mediatype: (string) ($payload['mediatype'] ?? ''),
            mimetype: (string) ($payload['mimetype'] ?? ''),
            caption: (string) ($payload['caption'] ?? ''),
            media: (string) ($payload['media'] ?? ''),
            fileName: (string) ($payload['fileName'] ?? ''),
            linkPreview: isset($payload['linkPreview']) ? (bool) $payload['linkPreview'] : null,
            delay: isset($payload['delay']) ? (int) $payload['delay'] : null,
            quoted: $payload['quoted'] ?? null,
            mentionsEveryOne: isset($payload['mentionsEveryOne']) ? (bool) $payload['mentionsEveryOne'] : null,
            mentioned: is_array($payload['mentioned'] ?? null) ? $payload['mentioned'] : [],
            idempotencyKey: (string) ($payload['idempotencyKey'] ?? Str::uuid()->toString())
        );
    }

    public function toArray(): array
    {
        return array_filter([
            'number' => $this->number,
            'mediatype' => $this->mediatype,
            'mimetype' => $this->mimetype,
            'caption' => $this->caption,
            'media' => $this->media,
            'fileName' => $this->fileName,
            'linkPreview' => $this->linkPreview,
            'delay' => $this->delay,
            'quoted' => $this->quoted,
            'mentionsEveryOne' => $this->mentionsEveryOne,
            'mentioned' => $this->mentioned,
            'idempotencyKey' => $this->idempotencyKey,
        ], static fn ($value) => $value !== null);
    }
}
