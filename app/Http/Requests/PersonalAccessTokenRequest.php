<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class PersonalAccessTokenRequest extends Request
{
    public function commonRules(): array
    {
        return ['tokenable_type' => 'required|string|max:255', 'tokenable_id' => 'required|integer', 'name' => 'required|string', 'token' => 'required|string|max:64', 'abilities' => 'string', 'last_used_at' => 'date', 'expires_at' => 'date'];
    }

    public function storeRules(): array
    {
        return ['token' => 'required|string|max:64|unique:personal_access_tokens,token'];
    }

    public function updateRules(): array
    {
        return ['token' => [Rule::unique('personal_access_tokens', 'token')->ignore($this->route('id'))]];
    }
}
