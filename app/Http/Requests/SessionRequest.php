<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class SessionRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_id' => 'integer', 'ip_address' => 'string|max:45', 'user_agent' => 'string', 'payload' => 'required|string', 'last_activity' => 'required|integer'];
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