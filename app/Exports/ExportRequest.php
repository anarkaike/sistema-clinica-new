<?php
declare(strict_types=1);

namespace App\Exports;

final class ExportRequest
{
    public function __construct(
        public readonly string $type,
        public readonly string $key,
        public readonly ExportTarget $target,
        public readonly array $params,
        public readonly int $businessId,
        public readonly string $locale = 'pt-BR',
        public readonly array $options = [],
    ) {
    }
}

