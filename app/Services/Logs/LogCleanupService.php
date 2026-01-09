<?php

namespace App\Services\Logs;

use Carbon\Carbon;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;

class LogCleanupService
{
    public function cleanBrowserLogs(int $keepHours): void
    {
        $this->cleanLogs('browser-*.log', max($keepHours, 0), '[AI Log Processor] Browser log removido');
    }

    public function cleanBackendLogs(int $keepHours): void
    {
        $this->cleanLogs('laravel-*.log', max($keepHours, 0));
    }

    public function cleanDatabaseLogs(int $keepHours): void
    {
        $this->cleanBackendLogs($keepHours);
    }

    protected function cleanLogs(string $pattern, int $keepHours, ?string $successMessage = null): void
    {
        if ($keepHours <= 0) {
            return;
        }

        $threshold = Carbon::now()->subHours($keepHours)->getTimestamp();
        $logPath = storage_path('logs');
        $files = glob($logPath . DIRECTORY_SEPARATOR . $pattern) ?: [];

        foreach ($files as $file) {
            try {
                $lastModified = @filemtime($file) ?: 0;
                if ($lastModified < $threshold) {
                    File::delete($file);
                    if ($successMessage) {
                        Log::debug($successMessage, ['file' => basename($file)]);
                    }
                }
            } catch (\Throwable $e) {
                Log::warning('[LogCleanupService] Não foi possível remover log antigo', [
                    'file' => $file,
                    'error' => $e->getMessage(),
                ]);
            }
        }
    }
}
