<?php
declare(strict_types=1);

namespace App\Exports\Adapters;

use App\Exports\ExportAdapterInterface;
use App\Exports\ExportRequest;
use App\Exports\ExportResult;
use App\Exports\Services\ExportStorageService;
use App\Exports\TemplateResolver;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;
use Illuminate\Support\Str;
use Spatie\Browsershot\Browsershot;

final class BrowsershotAdapter implements ExportAdapterInterface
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
        
        // Configura o Browsershot
        $browsershot = Browsershot::html($html)
            ->format('A4')
            ->margins(10, 10, 10, 10)
            ->showBackground()
            ->waitUntilNetworkIdle();
            
        // Opções extras via request
        if ($req->options['landscape'] ?? false) {
            $browsershot->landscape();
        }

        // Se tiver node_modules path customizado (ex: produção)
        // $browsershot->setNodeModulePath(base_path('node_modules'));

        $pdfContent = $browsershot->pdf();

        $url = null;
        $base64 = null;

        if ($req->options['store'] ?? false) {
            $filename = "{$req->key}-" . Str::uuid() . ".pdf";
            $path = $this->storageService->generatePath($req->businessId, $filename);
            $disk = $req->options['disk'] ?? 's3';
            $url = $this->storageService->store($pdfContent, $path, $disk);
        } else {
            $base64 = base64_encode($pdfContent);
        }

        return new ExportResult(
            mime: 'application/pdf',
            filename: "{$req->key}.pdf",
            contents: $base64,
            meta: [
                'target' => $req->target->value,
                'encoding' => $base64 ? 'base64' : null,
                'business_id' => $req->businessId,
                'renderer' => 'browsershot'
            ],
            url: $url
        );
    }
}
