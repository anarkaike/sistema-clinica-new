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

    public function __construct(string $modelClass, string $action, mixed $model)
    {
        $this->modelClass = $modelClass;
        $this->action = $action;
        $this->model = $model;
    }
}

