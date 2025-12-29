<?php

namespace App\Domain\Integrations\Mail\ValueObjects;

class SendEmailResponse
{
    public function __construct(
        public readonly bool $successful,
        public readonly ?string $messageId = null,
        public readonly ?string $rawResponse = null,
        public readonly ?string $error = null,
    ) {
    }
}
