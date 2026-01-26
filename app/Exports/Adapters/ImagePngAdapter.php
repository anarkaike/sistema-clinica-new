<?php
declare(strict_types=1);

namespace App\Exports\Adapters;

use App\Exports\ExportAdapterInterface;
use App\Exports\ExportRequest;
use App\Exports\ExportResult;
use App\Exports\TemplateResolver;
use App\Exports\Services\ExportStorageService;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;
use Illuminate\Support\Str;
use Spatie\Browsershot\Browsershot;

class ImagePngAdapter implements ExportAdapterInterface
{
    public function __construct(
        private readonly TemplateResolver $templateResolver,
        private readonly ExportStorageService $storageService
    ) {}

    public function render(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $view = $this->templateResolver->resolve($req);
        $html = View::make($view, ['params' => $req->params, 'business_id' => $req->businessId])->render();
        
        $browsershot = Browsershot::html($html)
            ->windowSize(800, 1200)
            ->deviceScaleFactor(2)
            ->showBackground()
            ->waitUntilNetworkIdle();
        
        $imageContent = $browsershot->screenshot();

        $url = null;
        $base64 = null;

        if ($req->options['store'] ?? false) {
            $filename = "{$req->key}-" . Str::uuid() . ".png";
            $path = $this->storageService->generatePath($req->businessId, $filename);
            $disk = $req->options['disk'] ?? 's3';
            $url = $this->storageService->store($imageContent, $path, $disk);
        } else {
            $base64 = base64_encode($imageContent);
        }

        return new ExportResult(
            mime: 'image/png',
            filename: "{$req->key}.png",
            contents: $base64,
            meta: [
                'target' => $req->target->value,
                'encoding' => $base64 ? 'base64' : null
            ],
            url: $url
        );
    }
}
