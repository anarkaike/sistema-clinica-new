<?php

namespace App\Console\Commands;

use App\Models\FinanceEventOutbox;
use Illuminate\Console\Command;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/finance-outbox.md
class RequeueFinanceOutboxCommand extends Command
{
    protected $signature = 'finance:outbox:requeue
                            {eventId? : Specific event id to requeue}
                            {--all : Requeue every failed event}
                            {--only=failed : Filter status (failed|processing|pending)}';

    protected $description = 'Requeue failed finance outbox events';

    public function handle(): int
    {
        $eventId = $this->argument('eventId');
        $all = (bool) $this->option('all');
        $status = $this->option('only') ?? 'failed';

        if (! in_array($status, ['failed', 'processing', 'pending'], true)) {
            $this->error('Invalid --only value. Use failed|processing|pending.');

            return self::INVALID;
        }

        if ($eventId) {
            $event = FinanceEventOutbox::query()->find($eventId);

            if (! $event) {
                $this->error("Event {$eventId} not found.");

                return self::FAILURE;
            }

            $this->requeueEvent($event);

            return self::SUCCESS;
        }

        if (! $all) {
            $this->error('Provide an eventId or use --all to requeue in bulk.');

            return self::INVALID;
        }

        $affected = FinanceEventOutbox::query()
            ->where('status', $status)
            ->update([
                'status' => 'pending',
                'available_at' => now(),
                'processed_at' => null,
                'last_error' => null,
            ]);

        $this->info("Requeued {$affected} {$status} event(s).");

        return self::SUCCESS;
    }

    protected function requeueEvent(FinanceEventOutbox $event): void
    {
        $event->forceFill([
            'status' => 'pending',
            'available_at' => now(),
            'processed_at' => null,
            'last_error' => null,
        ])->save();

        $this->info("Event {$event->getKey()} requeued.");
    }
}
