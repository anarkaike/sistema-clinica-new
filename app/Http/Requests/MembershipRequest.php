<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class MembershipRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_id' => 'required|integer|exists:users,id', 'business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'integer|exists:business_units,business_unit_id', 'role_id' => 'required|integer|exists:roles,role_id', 'status' => 'required|string|max:255'];
    }

    public function storeRules(): array
    {
        return ['user_id' => 'required|integer|exists:users,id|unique:memberships,user_id', 'business_id' => 'required|integer|exists:businesses,business_id|unique:memberships,business_id'];
    }

    public function updateRules(): array
    {
        return ['user_id' => [Rule::unique('memberships', 'user_id')->ignore($this->route('id'))], 'business_id' => [Rule::unique('memberships', 'business_id')->ignore($this->route('id'))]];
    }
}
