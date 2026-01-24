<?php
declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Exports\ExportRequest as ExportReq;
use App\Exports\ExportService;
use App\Exports\ExportTarget;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

final class ExportController extends Controller
{
    public function entity(Request $request)
    {
        $validated = $this->validate($request, [
            'key' => ['required', 'string'],
            'target' => ['required', 'string'],
            'params' => ['array'],
            'business_id' => ['required', 'integer'],
            'locale' => ['string'],
            'options' => ['array'],
        ]);

        $req = new ExportReq(
            'entity',
            $validated['key'],
            ExportTarget::from($validated['target']),
            $validated['params'] ?? [],
            (int) $validated['business_id'],
            $validated['locale'] ?? app()->getLocale(),
            $validated['options'] ?? [],
        );

        $result = app(ExportService::class)->handle($req);

        if ($request->boolean('download') || !empty($validated['options']['download'])) {
            if ($result->url) {
                return redirect()->away($result->url);
            }

            $content = base64_decode($result->contents);
            return response()->streamDownload(function () use ($content) {
                echo $content;
            }, $result->filename, ['Content-Type' => $result->mime]);
        }

        return response()->json([
            'mime' => $result->mime,
            'filename' => $result->filename,
            'contents' => $result->contents,
            'meta' => $result->meta,
            'url' => $result->url ?? null,
        ], Response::HTTP_OK);
    }

    public function business(Request $request)
    {
        $validated = $this->validate($request, [
            'key' => ['required', 'string'],
            'target' => ['required', 'string'],
            'params' => ['array'],
            'business_id' => ['required', 'integer'],
            'locale' => ['string'],
            'options' => ['array'],
        ]);

        $req = new ExportReq(
            'business',
            $validated['key'],
            ExportTarget::from($validated['target']),
            $validated['params'] ?? [],
            (int) $validated['business_id'],
            $validated['locale'] ?? app()->getLocale(),
            $validated['options'] ?? [],
        );

        $result = app(ExportService::class)->handle($req);

        if ($request->boolean('download') || !empty($validated['options']['download'])) {
            if ($result->url) {
                return redirect()->away($result->url);
            }

            $content = base64_decode($result->contents);
            return response()->streamDownload(function () use ($content) {
                echo $content;
            }, $result->filename, ['Content-Type' => $result->mime]);
        }

        return response()->json([
            'mime' => $result->mime,
            'filename' => $result->filename,
            'contents' => $result->contents,
            'url' => $result->url,
            'meta' => $result->meta,
        ], Response::HTTP_OK);
    }
}

