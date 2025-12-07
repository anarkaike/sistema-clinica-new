<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class CacheRequest extends Request
{
    public function commonRules(): array
    {
        return ['value' => '', 'expiration' => 'integer'];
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