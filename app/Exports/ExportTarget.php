<?php
declare(strict_types=1);

namespace App\Exports;

enum ExportTarget: string
{
    case PDF_A4 = 'pdf_a4';
    case PDF_TICKET = 'pdf_ticket';
    case PDF_BROWSERSHOT = 'pdf_browsershot';
    case HTML_EMAIL = 'html_email';
    case MARKDOWN_WHATSAPP = 'markdown_whatsapp';
    case IMAGE_PNG = 'image_png';
    case HTML_PREVIEW = 'html_preview';
}

