<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class FailedJobRequest extends Request
{
    public function commonRules(): array
    {
        return ['uuid' => 'required|string|max:255', 'connection' => 'required|string', 'queue' => 'required|string', 'payload' => 'required|string', 'exception' => 'required|string', 'failed_at' => 'required|date'];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [];
    }
}