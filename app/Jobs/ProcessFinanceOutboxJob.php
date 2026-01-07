<?php

namespace App\Jobs;

use App\Models\FinanceEventOutbox;
use App\Services\Finance\Outbox\FinanceOutboxDispatcher;
use App\Services\Telemetry\InsightsRecorder;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/finance-outbox.md
class ProcessFinanceOutboxJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    public int $backoff = 30;

    public function __construct(private readonly ?int $chunk = null)
    {
        $this->onQueue('finance-outbox');
    }

    public function handle(FinanceOutboxDispatcher $dispatcher, InsightsRecorder $insightsRecorder): void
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
                FinanceEventOutbox::query()
                    ->whereKey($event->getKey())
                    ->update([
                        'status' => 'failed',
                        'last_error' => Str::limit($throwable->getMessage(), 2000),
                    ]);
                $event = $event->fresh();
                Log::error('[FinanceOutbox] Failed to dispatch event', [
                    'event_id' => $event->getKey(),
                    'event_type' => $event->event_type,
                    'correlation_id' => $event->correlation_id,
                    'message' => $throwable->getMessage(),
                ]);
            }
        }

        $remaining = $this->remainingCount();

        $stats = [
            'processed' => $processed,
            'failed' => $failed,
            'skipped' => $skipped,
            'remaining' => $remaining,
        ];

        Log::info('[FinanceOutbox] Batch processing finished', $stats);
        $this->recordInsights($insightsRecorder, $stats);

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

    protected function recordInsights(InsightsRecorder $recorder, array $stats): void
    {
        $totalHandled = $stats['processed'] + $stats['failed'];
        if ($totalHandled === 0) {
            return;
        }

        $severity = $stats['failed'] > 0 ? 'high' : 'info';
        $message = sprintf(
            'Finance outbox dispatch finished — processed: %d, failed: %d, skipped: %d, remaining: %d',
            $stats['processed'],
            $stats['failed'],
            $stats['skipped'],
            $stats['remaining']
        );

        $recorder->record(
            source: 'finance_outbox',
            type: 'dispatcher',
            severity: $severity,
            message: $message,
            metadata: [
                'processed' => $stats['processed'],
                'failed' => $stats['failed'],
                'skipped' => $stats['skipped'],
                'remaining' => $stats['remaining'],
                'chunk' => $this->chunk,
            ]
        );
    }
}
