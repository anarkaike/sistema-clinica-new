<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class CacheRequest extends Request
{
    public function commonRules(): array
    {
        return ['value' => 'required|string', 'expiration' => 'required|integer'];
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