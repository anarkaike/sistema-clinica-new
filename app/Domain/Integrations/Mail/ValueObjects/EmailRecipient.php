<?php

namespace App\Domain\Integrations\Mail\ValueObjects;

class EmailRecipient
{
    public function __construct(
        public readonly string $email,
        public readonly ?string $name = null,
    ) {
    }
}
