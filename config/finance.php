<?php

use App\Domain\Finance\Events\PaymentCaptured;
use App\Domain\Finance\Events\SaleRegistered;
use App\Services\Finance\Outbox\Handlers\LogOutboxHandler;
use App\Services\Finance\Outbox\Handlers\PaymentCapturedOutboxHandler;
use App\Services\Finance\Outbox\Handlers\SaleRegisteredOutboxHandler;

return [
    'outbox' => [
        'chunk' => env('FINANCE_OUTBOX_CHUNK', 50),
        'handlers' => [
            SaleRegistered::class => SaleRegisteredOutboxHandler::class,
            PaymentCaptured::class => PaymentCapturedOutboxHandler::class,
            '*' => LogOutboxHandler::class,
        ],
    ],
];
