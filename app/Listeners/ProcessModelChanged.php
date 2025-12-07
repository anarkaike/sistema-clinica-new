<?php

namespace App\Listeners;

use App\Events\ModelChanged;
use App\Jobs\ProcessModelChangedJob;

class ProcessModelChanged
{
    public function handle(ModelChanged $event): void
    {
        ProcessModelChangedJob::dispatch($event->modelClass, $event->action, $event->model);
    }
}

