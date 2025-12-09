<?php

namespace App\Domain\Integrations\Data;

use Spatie\LaravelData\Data;

class MessageResponseData extends Data
{
    public function __construct(
        public string $externalId,
        public string $status,
        public ?string $timestamp = null,
        public array $raw = [],
    ) {
    }
}

