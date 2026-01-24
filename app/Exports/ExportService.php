<?php
declare(strict_types=1);

namespace App\Exports;

use App\Exports\Adapters\HtmlEmailAdapter;
use App\Exports\Adapters\MarkdownWhatsappAdapter;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Str;

final class ExportService
{
    public function handle(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $adapter = $this->resolveAdapter($req);
        $result = $adapter->render($req);
        $name = $this->suggestFilename($req, $result->filename);
        return new ExportResult($result->mime, $name, $result->contents, $result->meta);
    }

    private function resolveAdapter(ExportRequest $req): ExportAdapterInterface
    {
        return match ($req->target) {
            ExportTarget::HTML_EMAIL => new HtmlEmailAdapter(),
            ExportTarget::MARKDOWN_WHATSAPP => new MarkdownWhatsappAdapter(),
            default => throw new \RuntimeException(__('exports.unsupported_target')),
        };
    }

    private function suggestFilename(ExportRequest $req, string $name): string
    {
        $suffix = Str::slug($req->key);
        return "{$suffix}-{$name}";
    }
}

