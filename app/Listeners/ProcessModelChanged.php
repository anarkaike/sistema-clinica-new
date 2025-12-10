<?php

namespace App\Listeners;

use App\Events\ModelChanged;
use App\Jobs\ProcessModelChangedJob;

class ProcessModelChanged
{
    public function handle(ModelChanged $event): void
    {
        $job = new ProcessModelChangedJob($event->modelClass, $event->action, $event->model, $event->requestId, $event->tenantId, $event->userId);
        if ($event->tenantId) {
            $queue = 'business-'.$event->tenantId.'-default';
            dispatch($job->onQueue($queue));
            return;
        }
        dispatch($job);
    }
}
