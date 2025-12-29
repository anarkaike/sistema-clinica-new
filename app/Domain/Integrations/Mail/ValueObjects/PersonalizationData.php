<?php

namespace App\Domain\Integrations\Mail\ValueObjects;

class PersonalizationData
{
    public function __construct(
        public readonly string $email,
        public readonly array $data = [],
    ) {
    }
}
