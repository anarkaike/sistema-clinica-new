<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class CacheLockRequest extends Request
{
    public function commonRules(): array
    {
        return ['owner' => 'required|string|max:255', 'expiration' => 'required|integer'];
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