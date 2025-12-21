<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ApiKeyRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'business_id' => 'required|integer|exists:businesses,business_id',
            'name' => 'required|string|max:120',
            'scopes' => 'nullable|array',
            'scopes.*' => 'string',
            'expires_at' => 'nullable|date',
            'revoked_at' => 'nullable|date',
        ];
    }

    public function storeRules(): array
    {
        return [
            'name' => 'required|string|max:120',
        ];
    }

    public function updateRules(): array
    {
        return [
            'business_id' => 'sometimes|integer|exists:businesses,business_id',
            'name' => 'sometimes|string|max:120',
            'scopes' => 'sometimes|nullable|array',
            'scopes.*' => 'string',
            'expires_at' => 'sometimes|nullable|date',
            'revoked_at' => 'sometimes|nullable|date',
        ];
    }
}
