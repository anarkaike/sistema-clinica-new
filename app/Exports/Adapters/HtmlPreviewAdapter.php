<?php
declare(strict_types=1);

namespace App\Exports\Adapters;

use App\Exports\ExportAdapterInterface;
use App\Exports\ExportRequest;
use App\Exports\ExportResult;
use App\Exports\TemplateResolver;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;

class HtmlPreviewAdapter implements ExportAdapterInterface
{
    public function __construct(
        private readonly TemplateResolver $templateResolver
    ) {}

    public function render(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $view = $this->templateResolver->resolve($req);
        $html = View::make($view, ['params' => $req->params, 'business_id' => $req->businessId])->render();

        return new ExportResult(
            mime: 'text/html',
            filename: "{$req->key}.html",
            contents: base64_encode($html),
            meta: ['target' => $req->target->value]
        );
    }
}
