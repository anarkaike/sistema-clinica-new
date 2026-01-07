<?php

namespace App\Listeners\Finance;

use App\Domain\Finance\Events\SaleRegistered;
use App\Models\FinanceEventOutbox;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class WriteSaleRegisteredToOutbox implements ShouldQueue
{
    use InteractsWithQueue;

    public function handle(SaleRegistered $event): void
    {
        FinanceEventOutbox::create([
            'event_type' => SaleRegistered::class,
            'payload' => [
                'sale_id' => $event->saleId,
                'aggregate' => $event->aggregatePayload,
            ],
            'status' => 'pending',
            'correlation_id' => (string) $event->saleId,
            'available_at' => now(),
        ]);
    }
}
