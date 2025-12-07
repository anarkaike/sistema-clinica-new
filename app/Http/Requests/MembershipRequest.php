<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class MembershipRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_id' => 'integer', 'business_id' => 'integer', 'business_unit_id' => 'integer', 'role_id' => 'integer', 'status' => ''];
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