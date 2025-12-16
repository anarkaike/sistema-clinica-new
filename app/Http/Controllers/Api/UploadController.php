<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\TenantContext;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class UploadController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'file' => ['required', 'file', 'mimes:jpeg,jpg,png,webp,svg', 'max:5120'],
        ]);

        try {
            $file = $request->file('file');
            $tenant = TenantContext::fromRequest($request);
            $businessId = $tenant->businessId() ?: 0;
            $dir = 'uploads/'.$businessId.'/'.date('Y/m/d');
            $name = (string) (time().'_'.Str::random(8).'.'.$file->getClientOriginalExtension());
            $path = $file->storeAs($dir, $name, 's3');
            if (! is_string($path) || $path === '') {
                throw new \RuntimeException('Upload path is empty');
            }
            try {
                Storage::disk('s3')->setVisibility($path, 'public');
            } catch (\Throwable $e) {
            }
            $url = Storage::disk('s3')->url($path);
            if (! is_string($url) || $url === '') {
                $endpoint = config('filesystems.disks.s3.url');
                if ($endpoint) {
                    $url = rtrim($endpoint, '/') . '/' . ltrim($path, '/');
                } else {
                    $endpoint = config('filesystems.disks.s3.endpoint');
                    $bucket = config('filesystems.disks.s3.bucket');
                    if (is_string($endpoint) && is_string($bucket) && $endpoint !== '' && $bucket !== '') {
                        $base = rtrim($endpoint, '/');
                        $url = $base.'/'.$bucket.'/'.$path;
                    }
                }
            }
            $signedUrl = null;
            try {
                $signedUrl = Storage::disk('s3')->temporaryUrl($path, now()->addDays(7));
            } catch (\Throwable $e) {
                $signedUrl = $url;
            }

            return response()->json([
                'message' => __('api.success'),
                'path' => $path,
                'url' => $url,
                'signed_url' => $signedUrl,
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'type' => 'about:blank',
                'title' => 'UploadError',
                'status' => 500,
                'detail' => $e->getMessage(),
            ], 500);
        }
    }

    public function sign(Request $request)
    {
        $request->validate([
            'path' => ['nullable', 'string'],
            'url' => ['nullable', 'string'],
            'expires_minutes' => ['nullable', 'integer', 'min:1', 'max:10080'],
        ]);

        $path = (string) ($request->input('path') ?? '');
        $url = (string) ($request->input('url') ?? '');
        $expires = (int) ($request->input('expires_minutes') ?? 60 * 24 * 7);

        if ($path === '' && $url === '') {
            return response()->json([
                'type' => 'about:blank',
                'title' => 'InvalidRequest',
                'status' => 422,
                'detail' => 'Missing path or url',
            ], 422);
        }

        if ($path === '' && $url !== '') {
            // Check if URL is actually a relative path (does not start with http)
            if (!str_starts_with($url, 'http')) {
                $path = $url;
            } else {
                $endpoint = (string) (config('filesystems.disks.s3.url') ?: config('filesystems.disks.s3.endpoint') ?: '');
                $bucket = (string) (config('filesystems.disks.s3.bucket') ?: '');
                $prefix = rtrim($endpoint, '/').'/'.ltrim($bucket, '/').'/';
                
                // Try to extract path from full URL
                if ($endpoint && str_starts_with($url, $endpoint)) {
                     $path = ltrim(substr($url, strlen($endpoint)), '/');
                     if ($bucket && str_starts_with($path, $bucket.'/')) {
                         $path = ltrim(substr($path, strlen($bucket.'/')), '/');
                     }
                } elseif (str_starts_with($url, $prefix)) {
                    $path = substr($url, strlen($prefix));
                } else {
                    // Fallback: try to extract path after bucket name
                    $pos = strpos($url, '/'.$bucket.'/');
                    if ($pos !== false) {
                        $path = ltrim(substr($url, $pos + strlen('/'.$bucket.'/')), '/');
                    }
                }
            }
        }
        
        // Ensure path is valid for S3 (cannot be empty)
        if (empty($path)) {
             return response()->json([
                'type' => 'about:blank',
                'title' => 'SignError',
                'status' => 422,
                'detail' => 'Could not extract valid path from URL',
                'url' => $url,
            ], 422);
        }

        try {
            $signed = Storage::disk('s3')->temporaryUrl($path, now()->addMinutes($expires));

            return response()->json([
                'signed_url' => $signed,
            ]);
        } catch (\Throwable $e) {
            $endpoint = (string) (config('filesystems.disks.s3.url') ?: config('filesystems.disks.s3.endpoint') ?: '');
            $bucket = (string) (config('filesystems.disks.s3.bucket') ?: '');
            $fallback = $endpoint && $bucket ? (rtrim($endpoint, '/').'/'.$bucket.'/'.ltrim($path, '/')) : null;

            return response()->json([
                'type' => 'about:blank',
                'title' => 'SignError',
                'status' => 500,
                'detail' => $e->getMessage(),
                'url' => $fallback,
            ], 500);
        }
    }
}
