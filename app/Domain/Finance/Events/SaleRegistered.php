<?php

namespace App\Domain\Finance\Events;

use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class SaleRegistered
{
    use Dispatchable;
    use SerializesModels;

    public function __construct(
        public int $saleId,
        public array $aggregatePayload
    ) {
    }
}
