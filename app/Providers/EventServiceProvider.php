<?php

namespace App\Providers;

use App\Events\ModelChanged;
use App\Listeners\ProcessModelChanged;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        ModelChanged::class => [
            ProcessModelChanged::class,
        ],
    ];
}
