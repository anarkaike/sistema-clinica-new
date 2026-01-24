<?php
declare(strict_types=1);

namespace App\Exports;

interface ExportAdapterInterface
{
    public function render(ExportRequest $req): ExportResult;
}

