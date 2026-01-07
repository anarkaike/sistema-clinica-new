<?php

namespace App\Services\Finance\Outbox\Handlers;

use App\Models\FinanceEventOutbox;
use App\Services\Finance\Outbox\Contracts\OutboxHandler;
use Illuminate\Support\Facades\Log;

class PaymentCapturedOutboxHandler implements OutboxHandler
{
    public function handle(FinanceEventOutbox $event): void
    {
        Log::channel('stack')->info('[FinanceOutbox] PaymentCaptured dispatched', [
            'event_id' => $event->getKey(),
            'payload' => $event->payload,
        ]);
    }
}
