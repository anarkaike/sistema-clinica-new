<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class FailedJobRequest extends Request
{
    public function commonRules(): array
    {
        return ['uuid' => 'required|string|max:255', 'connection' => 'required|string', 'queue' => 'required|string', 'payload' => 'required|string', 'exception' => 'required|string', 'failed_at' => 'required|date'];
    }

    public function storeRules(): array
    {
        return ['uuid' => 'required|string|max:255|unique:failed_jobs,uuid'];
    }

    public function updateRules(): array
    {
        return ['uuid' => [Rule::unique('failed_jobs', 'uuid')->ignore($this->route('id'))]];
    }
}
