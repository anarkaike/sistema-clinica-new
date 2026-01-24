<?php
declare(strict_types=1);

namespace App\Exports\Adapters;

use App\Exports\ExportAdapterInterface;
use App\Exports\ExportRequest;
use App\Exports\ExportResult;
use App\Exports\TemplateResolver;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;

final class HtmlEmailAdapter implements ExportAdapterInterface
{
    public function __construct(
        private readonly TemplateResolver $templateResolver
    ) {}

    public function render(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $view = $this->templateResolver->resolve($req);
        $html = View::make($view, ['params' => $req->params, 'businessId' => $req->businessId])->render();
        $filename = "{$req->key}-email.html";
        return new ExportResult(
            mime: 'text/html; charset=utf-8', 
            filename: $filename, 
            contents: $html, 
            meta: ['target' => $req->target->value]
        );
    }
}
