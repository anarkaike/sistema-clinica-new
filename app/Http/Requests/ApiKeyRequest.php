<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class ApiKeyRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'name' => 'required|string|max:120', 'secret_hash' => 'required|string', 'last_four' => 'required', 'scopes' => '', 'last_used_at' => 'date', 'expires_at' => 'date', 'revoked_at' => 'date', 'created_by' => 'integer', 'updated_by' => 'integer'];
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