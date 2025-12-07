<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class ProcessModelChangedJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public string $modelClass;
    public string $action;
    public mixed $model;

    public function __construct(string $modelClass, string $action, mixed $model)
    {
        $this->modelClass = $modelClass;
        $this->action = $action;
        $this->model = $model;
    }

    public function handle(): void
    {
        // Implementar processamento assíncrono (auditoria, notificações, integrações)
    }
}

