<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class CacheLockRequest extends Request
{
    public function commonRules(): array
    {
        return ['owner' => '', 'expiration' => 'integer'];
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