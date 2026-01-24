<?php
declare(strict_types=1);

namespace App\Exports\Adapters;

use App\Exports\ExportAdapterInterface;
use App\Exports\ExportRequest;
use App\Exports\ExportResult;
use App\Exports\Services\ExportStorageService;
use App\Exports\TemplateResolver;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;
use Illuminate\Support\Str;

final class PdfTicketAdapter implements ExportAdapterInterface
{
    public function __construct(
        private readonly TemplateResolver $templateResolver,
        private readonly ExportStorageService $storageService
    ) {}

    public function render(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $view = $this->templateResolver->resolve($req);
        $html = View::make($view, ['params' => $req->params, 'businessId' => $req->businessId])->render();
        // Ticket: página estreita, 80mm de largura (aprox 226pt)
        $pdf = Pdf::loadHTML($html)->setPaper([0, 0, 226.77, 841.89], 'portrait');
        $content = $pdf->output();

        $url = null;
        $base64 = null;

        if ($req->options['store'] ?? false) {
            $filename = "{$req->key}-" . Str::uuid() . ".pdf";
            $path = $this->storageService->generatePath($req->businessId, $filename);
            $disk = $req->options['disk'] ?? 's3';
            $url = $this->storageService->store($content, $path, $disk);
        } else {
            $base64 = base64_encode($content);
        }

        return new ExportResult(
            mime: 'application/pdf',
            filename: "{$req->key}-ticket.pdf",
            contents: $base64,
            meta: [
                'target' => $req->target->value,
                'encoding' => $base64 ? 'base64' : null,
                'business_id' => $req->businessId
            ],
            url: $url
        );
    }
}
