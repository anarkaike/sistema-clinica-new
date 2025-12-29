<?php

namespace App\Domain\Integrations\Mail\ValueObjects;

class Attachment
{
    public function __construct(
        public readonly string $filename,
        public readonly string $contentBase64,
        public readonly string $disposition = 'attachment',
        public readonly ?string $id = null,
    ) {
    }
}
