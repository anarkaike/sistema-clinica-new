<?php
declare(strict_types=1);

namespace App\Exports;

final class ExportResult
{
    public function __construct(
        public readonly string $mime,
        public readonly string $filename,
        public readonly ?string $contents,
        public readonly array $meta = [],
        public readonly ?string $url = null,
    ) {
    }
}

