<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\UploadRequest;
use App\Http\Traits\ApiResponseTrait;
use App\Services\TenantContext;
use App\Services\UploadService;

class UploadController extends Controller
{
    use ApiResponseTrait;

    public function __construct(private UploadService $uploadService)
    {
    }

    public function store(UploadRequest $request)
    {
        try {
            $tenant = TenantContext::fromRequest($request);
            $payload = $this->uploadService->handleUpload(
                $request->file('file'),
                $tenant->businessId()
            );

            return $this->successResponse($payload);
        } catch (\Throwable $e) {
            report($e);

            return $this->errorResponse(
                __('api.error_occurred'),
                500,
                ['detail' => $e->getMessage()]
            );
        }
    }

    public function sign(UploadRequest $request)
    {
        $validated = $request->validated();
        $path = $validated['path'] ?? null;
        $url = $validated['url'] ?? null;
        $expires = $validated['expires_minutes'] ?? (60 * 24 * 7);

        try {
            $signed = $this->uploadService->generateSignedUrl($path, $url, (int) $expires);

            return $this->successResponse([
                'signed_url' => $signed,
            ]);
        } catch (\InvalidArgumentException $e) {
            return $this->validationErrorResponse([
                'path' => [$e->getMessage()],
            ]);
        } catch (\Throwable $e) {
            report($e);

            return $this->errorResponse(
                __('api.error_occurred'),
                500,
                ['detail' => $e->getMessage()]
            );
        }
    }
}
