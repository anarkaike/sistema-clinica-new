<?php

namespace App\Console\Commands;

use App\Services\Logs\LogCleanupService;
use Illuminate\Console\Command;

class PruneLogsCommand extends Command
{
    protected $signature = 'logs:prune';

    protected $description = 'Remove arquivos de log antigos conforme a retenção configurada';

    public function handle(LogCleanupService $cleanupService): int
    {
        $retention = config('log_retention');

        $frontendHours = (int) ($retention['frontend_hours'] ?? 48);
        $backendHours = (int) ($retention['backend_hours'] ?? 48);
        $databaseHours = (int) ($retention['database_hours'] ?? 48);

        $cleanupService->cleanBrowserLogs($frontendHours);
        $cleanupService->cleanBackendLogs($backendHours);
        $cleanupService->cleanDatabaseLogs($databaseHours);

        $this->info(sprintf(
            'Logs prunados (frontend: %dh, backend: %dh, database: %dh).',
            $frontendHours,
            $backendHours,
            $databaseHours
        ));

        return self::SUCCESS;
    }
}
