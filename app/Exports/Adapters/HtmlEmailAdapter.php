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
    public function render(ExportRequest $req): ExportResult
    {
        App::setLocale($req->locale);
        $view = app(TemplateResolver::class)->resolve($req);
        $html = View::make($view, ['params' => $req->params, 'businessId' => $req->businessId])->render();
        $filename = "{$req->key}-email.html";
        return new ExportResult('text/html; charset=utf-8', $filename, $html, ['target' => $req->target->value]);
    }
}

