<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class JobRequest extends Request
{
    public function commonRules(): array
    {
        return ['queue' => '', 'payload' => '', 'attempts' => 'integer', 'reserved_at' => 'integer', 'available_at' => 'integer'];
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