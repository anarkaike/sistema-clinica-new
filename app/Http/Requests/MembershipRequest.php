<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class MembershipRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_id' => 'required|integer|exists:users,id', 'business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'integer|exists:business_units,business_unit_id', 'role_id' => 'required|integer|exists:roles,role_id', 'status' => 'required|string|max:255'];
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