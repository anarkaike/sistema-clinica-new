<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PasswordResetTokenRequest extends Request
{
    public function commonRules(): array
    {
        return ['token' => ''];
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