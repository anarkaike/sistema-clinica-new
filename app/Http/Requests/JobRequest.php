<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class JobRequest extends Request
{
    public function commonRules(): array
    {
        return ['queue' => 'required|string|max:255', 'payload' => 'required|string', 'attempts' => 'required|integer', 'reserved_at' => 'integer', 'available_at' => 'required|integer'];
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