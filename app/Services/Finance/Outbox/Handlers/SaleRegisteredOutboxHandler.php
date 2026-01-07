<?php

namespace App\Services\Finance\Outbox\Handlers;

use App\Models\FinanceEventOutbox;
use App\Services\Finance\Outbox\Contracts\OutboxHandler;
use Illuminate\Support\Facades\Log;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/finance-outbox.md
class SaleRegisteredOutboxHandler implements OutboxHandler
{
    public function handle(FinanceEventOutbox $event): void
    {
        Log::channel('stack')->info('[FinanceOutbox] SaleRegistered dispatched', [
            'event_id' => $event->getKey(),
            'payload' => $event->payload,
        ]);
    }
}
