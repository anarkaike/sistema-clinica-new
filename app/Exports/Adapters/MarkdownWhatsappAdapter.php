<?php
declare(strict_types=1);

namespace App\Exports\Adapters;

use App\Exports\ExportAdapterInterface;
use App\Exports\ExportRequest;
use App\Exports\ExportResult;
use Illuminate\Support\Facades\App;

final class MarkdownWhatsappAdapter implements ExportAdapterInterface
{
    public function render(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $title = __('exports.whatsapp.title', ['key' => $req->key]);
        $body = __('exports.whatsapp.body');
        $lines = [
            "# {$title}",
            $body,
        ];
        $text = implode("\n\n", $lines);
        $filename = "{$req->key}-whatsapp.md";
        return new ExportResult('text/markdown; charset=utf-8', $filename, $text, ['target' => $req->target->value]);
    }
}

