<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use App\Events\ModelChanged;
use App\Listeners\ProcessModelChanged;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        ModelChanged::class => [
            ProcessModelChanged::class,
        ],
    ];
}

