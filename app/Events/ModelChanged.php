<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ModelChanged
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public string $modelClass;

    public string $action; // created|updated|deleted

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
}
