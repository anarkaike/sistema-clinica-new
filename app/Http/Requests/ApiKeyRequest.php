<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ApiKeyRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'name' => '', 'secret_hash' => '', 'last_four' => '', 'scopes' => '', 'last_used_at' => 'date', 'expires_at' => 'date', 'revoked_at' => 'date', 'created_by' => 'integer', 'updated_by' => 'integer'];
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