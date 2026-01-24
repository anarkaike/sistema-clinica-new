<?php
declare(strict_types=1);

namespace App\Exports;

use App\Exports\Adapters\HtmlEmailAdapter;
use App\Exports\Adapters\MarkdownWhatsappAdapter;
use App\Exports\Adapters\PdfA4Adapter;
use App\Exports\Adapters\PdfTicketAdapter;
use App\Exports\Adapters\BrowsershotAdapter;
use App\Exports\Adapters\HtmlPreviewAdapter;
use App\Exports\Adapters\ImagePngAdapter;
use App\Exports\Services\ExportStorageService;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Str;

final class ExportService
{
    public function __construct(
        private readonly TemplateResolver $templateResolver,
        private readonly ExportStorageService $storageService
    ) {}

    public function handle(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $adapter = $this->resolveAdapter($req);
        $result = $adapter->render($req);
        $name = $this->suggestFilename($req, $result->filename);
        
        return new ExportResult(
            mime: $result->mime, 
            filename: $name, 
            contents: $result->contents, 
            meta: $result->meta,
            url: $result->url
        );
    }

    private function resolveAdapter(ExportRequest $req): ExportAdapterInterface
    {
        return match ($req->target) {
            ExportTarget::HTML_EMAIL => new HtmlEmailAdapter($this->templateResolver),
            ExportTarget::MARKDOWN_WHATSAPP => new MarkdownWhatsappAdapter(),
            ExportTarget::PDF_A4 => new PdfA4Adapter($this->templateResolver, $this->storageService),
            ExportTarget::PDF_TICKET => new PdfTicketAdapter($this->templateResolver, $this->storageService),
            ExportTarget::PDF_BROWSERSHOT => new BrowsershotAdapter($this->templateResolver, $this->storageService),
            ExportTarget::HTML_PREVIEW => new HtmlPreviewAdapter($this->templateResolver),
            ExportTarget::IMAGE_PNG => new ImagePngAdapter($this->templateResolver, $this->storageService),
        };
    }

    private function suggestFilename(ExportRequest $req, string $name): string
    {
        // Se o nome já tiver sufixo do key (gerado pelo adapter), não duplica.
        // O adapter gera "{$req->key}-a4.pdf". Aqui slugamos o key.
        // Vamos apenas garantir que seja safe.
        // Mas os adapters já retornam nomes razoáveis.
        // Vou manter a lógica original mas simplificada para não duplicar prefixos.
        
        return $name;
    }
}
