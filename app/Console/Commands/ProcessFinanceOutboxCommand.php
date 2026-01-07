<?php

namespace App\Console\Commands;

use App\Jobs\ProcessFinanceOutboxJob;
use Illuminate\Console\Command;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/finance-outbox.md
class ProcessFinanceOutboxCommand extends Command
{
    protected $signature = 'finance:outbox:process {--chunk= : Override default chunk size}';

    protected $description = 'Process pending finance outbox events immediately';

    public function handle(): int
    {
        $chunk = $this->option('chunk');
        $chunk = is_numeric($chunk) ? (int) $chunk : null;

        ProcessFinanceOutboxJob::dispatchSync($chunk);

        $this->info('Finance outbox dispatcher executed.');

        return self::SUCCESS;
    }
}
