<?php
declare(strict_types=1);

namespace App\Exports;

final class TemplateResolver
{
    public function resolve(ExportRequest $req): string
    {
        if ($req->type === 'entity') {
            return match ($req->target) {
                ExportTarget::PDF_A4 => "exports/entities/{$req->key}/a4",
                ExportTarget::PDF_TICKET => "exports/entities/{$req->key}/ticket",
                ExportTarget::HTML_EMAIL => "exports/entities/{$req->key}/email",
                ExportTarget::MARKDOWN_WHATSAPP => "exports/entities/{$req->key}/whatsapp_md",
                ExportTarget::IMAGE_PNG => "exports/entities/{$req->key}/image",
            };
        }
        return match ($req->target) {
            ExportTarget::PDF_A4 => "exports/business/{$req->key}/a4",
            ExportTarget::PDF_TICKET => "exports/business/{$req->key}/ticket",
            ExportTarget::HTML_EMAIL => "exports/business/{$req->key}/email",
            ExportTarget::MARKDOWN_WHATSAPP => "exports/business/{$req->key}/whatsapp_md",
            ExportTarget::IMAGE_PNG => "exports/business/{$req->key}/image",
        };
    }
}

