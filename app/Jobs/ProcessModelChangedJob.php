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

    public ?string $requestId;

    public ?int $tenantId;

    public ?int $userId;

    public function __construct(string $modelClass, string $action, mixed $model, ?string $requestId = null, ?int $tenantId = null, ?int $userId = null)
    {
        $this->modelClass = $modelClass;
        $this->action = $action;
        $this->model = $model;
        $this->requestId = $requestId;
        $this->tenantId = $tenantId;
        $this->userId = $userId;
    }

    public function handle(): void
    {
        \Log::info('model.changed', [
            'model' => $this->modelClass,
            'action' => $this->action,
            'id' => method_exists($this->model, 'getKey') ? $this->model->getKey() : null,
            'request_id' => $this->requestId,
            'tenant_id' => $this->tenantId,
            'user_id' => $this->userId,
        ]);
    }
}
