<?php

namespace App\Jobs;

use App\Models\FinanceEventOutbox;
use App\Services\Finance\Outbox\FinanceOutboxDispatcher;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Throwable;

class ProcessFinanceOutboxJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    public int $backoff = 30;

    public function __construct(private readonly ?int $chunk = null)
    {
        $this->onQueue('finance-outbox');
    }

    public function handle(FinanceOutboxDispatcher $dispatcher): void
    {
        $chunkSize = $this->chunk ?? (int) config('finance.outbox.chunk', 50);

        $events = FinanceEventOutbox::ready()
            ->orderBy('id')
            ->limit($chunkSize)
            ->get();

        if ($events->isEmpty()) {
            Log::debug('[FinanceOutbox] No pending events to process.');

            return;
        }

        $processed = 0;
        $failed = 0;
        $skipped = 0;

        foreach ($events as $event) {
            if (! $event->markProcessing()) {
                $skipped++;

                continue;
            }

            try {
                $dispatcher->dispatch($event);
                $event->markProcessed();
                $processed++;
            } catch (Throwable $throwable) {
                $failed++;
                $event->markFailed($throwable);
                Log::error('[FinanceOutbox] Failed to dispatch event', [
                    'event_id' => $event->getKey(),
                    'event_type' => $event->event_type,
                    'correlation_id' => $event->correlation_id,
                    'message' => $throwable->getMessage(),
                ]);
            }
        }

        $remaining = $this->remainingCount();

        Log::info('[FinanceOutbox] Batch processing finished', [
            'processed' => $processed,
            'failed' => $failed,
            'skipped' => $skipped,
            'remaining' => $remaining,
        ]);

        if ($remaining > 0) {
            $this->dispatchNextBatch();
        }
    }

    protected function remainingCount(): int
    {
        return FinanceEventOutbox::ready()->count();
    }

    protected function dispatchNextBatch(): void
    {
        static::dispatch($this->chunk)->delay(now()->addSeconds(5));
    }
}
