<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PersonalAccessTokenRequest extends Request
{
    public function commonRules(): array
    {
        return ['tokenable_type' => 'required|string|max:255', 'tokenable_id' => 'required|integer', 'name' => 'required|string', 'token' => 'required|string|max:64', 'abilities' => 'string', 'last_used_at' => 'date', 'expires_at' => 'date'];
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