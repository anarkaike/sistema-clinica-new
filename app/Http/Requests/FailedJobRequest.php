<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class FailedJobRequest extends Request
{
    public function commonRules(): array
    {
        return ['uuid' => '', 'connection' => '', 'queue' => '', 'payload' => '', 'exception' => '', 'failed_at' => 'date'];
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