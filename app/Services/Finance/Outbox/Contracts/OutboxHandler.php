<?php

namespace App\Services\Finance\Outbox\Contracts;

use App\Models\FinanceEventOutbox;

interface OutboxHandler
{
    public function handle(FinanceEventOutbox $event): void;
}
