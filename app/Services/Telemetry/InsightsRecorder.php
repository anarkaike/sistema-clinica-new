<?php

namespace App\Services\Telemetry;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class InsightsRecorder
{
    public function record(string $source, string $type, string $severity, string $message, array $metadata = []): void
    {
        if (! config('insights.enabled', true)) {
            return;
        }

        $basePath = rtrim((string) config('insights.events_path', ''), DIRECTORY_SEPARATOR);
        if (empty($basePath)) {
            return;
        }

        $timestamp = CarbonImmutable::now()->toIso8601String();
        $event = [
            'source' => $source ?: (string) config('insights.default_source', 'manual'),
            'type' => $type,
            'severity' => $severity,
            'message' => $message,
            'timestamp' => $timestamp,
            'metadata' => $metadata,
        ];

        try {
            $this->persistEvent($basePath, $event);
        } catch (\Throwable $throwable) {
            Log::warning('[InsightsRecorder] Failed to persist event', [
                'error' => $throwable->getMessage(),
            ]);
        }
    }

    protected function persistEvent(string $basePath, array $event): void
    {
        if (! File::exists($basePath)) {
            File::makeDirectory($basePath, 0755, true);
        }

        $dateLabel = CarbonImmutable::now()->format('Ymd');
        $sourceSlug = Str::slug($event['source'] ?? (string) config('insights.default_source', 'manual')) ?: 'misc';
        $filePath = $basePath.DIRECTORY_SEPARATOR.$dateLabel.'-'.$sourceSlug.'.json';

        $events = [];
        if (File::exists($filePath)) {
            $decoded = json_decode(File::get($filePath), true);
            if (is_array($decoded)) {
                $events = $decoded;
            }
        }

        $events[] = $event;

        File::put($filePath, json_encode($events, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    }
}
