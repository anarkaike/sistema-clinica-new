<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class UploadService
{
    public function handleUpload(UploadedFile $file, ?int $businessId = null): array
    {
        $businessId = $businessId ?? 0;
        $directory = sprintf('uploads/%s/%s', $businessId, now()->format('Y/m/d'));
        $name = sprintf('%s_%s.%s', now()->timestamp, Str::random(8), $file->getClientOriginalExtension());

        return $this->uploadToDirectory($file, $directory, $name);
    }

    public function uploadToDirectory(UploadedFile $file, string $directory, ?string $name = null): array
    {
        $name = $name ?: sprintf('%s_%s.%s', now()->timestamp, Str::random(8), $file->getClientOriginalExtension());

        $path = $file->storeAs($directory, $name, 's3');
        if (! is_string($path) || $path === '') {
            throw new \RuntimeException('Upload path is empty');
        }

        $this->makePublic($path);

        return [
            'path' => $path,
            'url' => $this->resolveUrl($path),
            'signed_url' => $this->temporaryUrl($path),
        ];
    }

    public function deletePath(?string $path): void
    {
        if (! $path) {
            return;
        }

        Storage::disk('s3')->delete($path);
    }

    public function generateSignedUrl(?string $path, ?string $url, int $expiresMinutes): string
    {
        $path = $path ?: $this->extractPathFromUrl($url);

        if (! $path) {
            throw new \InvalidArgumentException('Could not extract valid path from URL');
        }

        return Storage::disk('s3')->temporaryUrl($path, now()->addMinutes($expiresMinutes));
    }

    protected function makePublic(string $path): void
    {
        try {
            Storage::disk('s3')->setVisibility($path, 'public');
        } catch (\Throwable $e) {
            // ignore visibility issues; fallback handled by resolveUrl
        }
    }

    protected function resolveUrl(string $path): string
    {
        $url = Storage::disk('s3')->url($path);
        if (is_string($url) && $url !== '') {
            return $url;
        }

        $endpoint = Config::get('filesystems.disks.s3.url')
            ?: Config::get('filesystems.disks.s3.endpoint');
        $bucket = Config::get('filesystems.disks.s3.bucket');

        if ($endpoint && $bucket) {
            return rtrim($endpoint, '/').'/'.$bucket.'/'.ltrim($path, '/');
        }

        return $path;
    }

    protected function temporaryUrl(string $path)
    {
        try {
            return Storage::disk('s3')->temporaryUrl($path, now()->addDays(7));
        } catch (\Throwable $e) {
            return $this->resolveUrl($path);
        }
    }

    protected function extractPathFromUrl(?string $url): ?string
    {
        if (! $url) {
            return null;
        }

        if (! Str::startsWith($url, 'http')) {
            return $url;
        }

        $endpoint = (string) (Config::get('filesystems.disks.s3.url')
            ?: Config::get('filesystems.disks.s3.endpoint')
            ?: '');
        $bucket = (string) (Config::get('filesystems.disks.s3.bucket') ?: '');

        $prefix = rtrim($endpoint, '/').'/'.ltrim($bucket, '/').'/';
        if ($endpoint && Str::startsWith($url, $endpoint)) {
            $path = ltrim(Str::after($url, $endpoint), '/');
            if ($bucket && Str::startsWith($path, $bucket.'/')) {
                $path = ltrim(Str::after($path, $bucket.'/'), '/');
            }

            return $path;
        }

        if ($bucket && Str::startsWith($url, $prefix)) {
            return Str::after($url, $prefix);
        }

        $needle = '/'.$bucket.'/';
        if ($bucket && str_contains($url, $needle)) {
            return ltrim(Str::after($url, $needle), '/');
        }

        return null;
    }
}
