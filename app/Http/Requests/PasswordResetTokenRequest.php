<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class PasswordResetTokenRequest extends Request
{
    public function commonRules(): array
    {
        return ['token' => 'required|string|max:255'];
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