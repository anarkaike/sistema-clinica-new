<?php

namespace App\Listeners\Finance;

use App\Domain\Finance\Events\PaymentCaptured;
use App\Models\FinanceEventOutbox;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class WritePaymentCapturedToOutbox implements ShouldQueue
{
    use InteractsWithQueue;

    public function handle(PaymentCaptured $event): void
    {
        FinanceEventOutbox::create([
            'event_type' => PaymentCaptured::class,
            'payload' => [
                'sale_id' => $event->saleId,
                'transaction_id' => $event->transactionId,
                'data' => $event->payload,
            ],
            'status' => 'pending',
            'correlation_id' => (string) $event->transactionId,
            'available_at' => now(),
        ]);
    }
}
