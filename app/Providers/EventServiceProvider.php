<?php

namespace App\Providers;

use App\Events\ModelChanged;
use App\Listeners\ProcessModelChanged;
use App\Domain\Agenda\Events\AppointmentBooked;
use App\Listeners\HandleAppointmentBooked;
use App\Domain\Finance\Events\PaymentCaptured;
use App\Domain\Finance\Events\SaleRegistered;
use App\Domain\Finance\Events\SubscriptionStatusChanged;
use App\Listeners\Finance\ApplyTenantBlockOnSubscription;
use App\Listeners\Finance\WritePaymentCapturedToOutbox;
use App\Listeners\Finance\WriteSaleRegisteredToOutbox;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        ModelChanged::class => [
            ProcessModelChanged::class,
        ],
        AppointmentBooked::class => [
            HandleAppointmentBooked::class,
        ],
        SaleRegistered::class => [
            WriteSaleRegisteredToOutbox::class,
        ],
        PaymentCaptured::class => [
            WritePaymentCapturedToOutbox::class,
        ],
        SubscriptionStatusChanged::class => [
            ApplyTenantBlockOnSubscription::class,
        ],
    ];
}
