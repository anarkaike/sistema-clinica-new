<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class RoleRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'role_name' => 'required|string|max:255',
            'slug' => 'required|string|max:255',
            'description' => 'string',
            'is_admin_saas' => 'boolean',
        ];
    }

    public function storeRules(): array
    {
        return ['role_name' => 'required|string|max:255|unique:roles,role_name', 'slug' => 'required|string|max:255|unique:roles,slug'];
    }

    public function updateRules(): array
    {
        return [
            'role_name' => [Rule::unique('roles', 'role_name')->ignore($this->route('role'), 'role_id')],
            'slug' => [Rule::unique('roles', 'slug')->ignore($this->route('role'), 'role_id')],
        ];
    }
}
