<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class SessionRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_id' => 'integer', 'ip_address' => '', 'user_agent' => '', 'payload' => '', 'last_activity' => 'integer'];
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