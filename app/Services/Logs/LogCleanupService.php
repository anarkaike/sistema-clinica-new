<?php

namespace App\Services\Logs;

use Carbon\Carbon;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;

class LogCleanupService
{
    /**
     * Remove arquivos de log do navegador mais antigos que o número de dias configurado.
     */
    public function cleanBrowserLogs(int $keepDays): void
    {
        $keepDays = max($keepDays, 0);
        $threshold = Carbon::now()->subDays($keepDays)->startOfDay()->getTimestamp();
        $logPath = storage_path('logs');
        $files = glob($logPath . DIRECTORY_SEPARATOR . 'browser-*.log') ?: [];

        foreach ($files as $file) {
            try {
                $lastModified = @filemtime($file) ?: 0;
                if ($lastModified < $threshold) {
                    File::delete($file);
                    Log::debug('[AI Log Processor] Browser log removido', ['file' => basename($file)]);
                }
            } catch (\Throwable $e) {
                Log::warning('[AI Log Processor] Não foi possível remover log antigo', [
                    'file' => $file,
                    'error' => $e->getMessage(),
                ]);
            }
        }
    }
}
