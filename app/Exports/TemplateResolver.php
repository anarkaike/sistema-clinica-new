<?php
declare(strict_types=1);

namespace App\Exports;

final class TemplateResolver
{
    public function resolve(ExportRequest $req): string
    {
        if ($req->type === 'entity') {
            return match ($req->target) {
                ExportTarget::PDF_A4, ExportTarget::PDF_BROWSERSHOT, ExportTarget::IMAGE_PNG, ExportTarget::HTML_PREVIEW => "exports/entities/{$req->key}/a4",
                ExportTarget::PDF_TICKET => "exports/entities/{$req->key}/ticket",
                ExportTarget::HTML_EMAIL => "exports/entities/{$req->key}/email",
                ExportTarget::MARKDOWN_WHATSAPP => "exports/entities/{$req->key}/whatsapp_md",
            };
        }
        return match ($req->target) {
            ExportTarget::PDF_A4, ExportTarget::PDF_BROWSERSHOT, ExportTarget::IMAGE_PNG, ExportTarget::HTML_PREVIEW => "exports/business/{$req->key}/a4",
            ExportTarget::PDF_TICKET => "exports/business/{$req->key}/ticket",
            ExportTarget::HTML_EMAIL => "exports/business/{$req->key}/email",
            ExportTarget::MARKDOWN_WHATSAPP => "exports/business/{$req->key}/whatsapp_md",
        };
    }
}

