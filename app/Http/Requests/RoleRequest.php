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
        return [
            'role_name' => ['required', 'string', 'max:255', Rule::unique('roles', 'role_name')],
            'slug' => ['required', 'string', 'max:255', Rule::unique('roles', 'slug')],
        ];
    }

    public function updateRules(): array
    {
        return [
            'role_name' => ['sometimes', 'string', 'max:255', Rule::unique('roles', 'role_name')->ignore($this->route('role'), 'role_id')],
            'slug' => ['sometimes', 'string', 'max:255', Rule::unique('roles', 'slug')->ignore($this->route('role'), 'role_id')],
        ];
    }

    public function messages(): array
    {
        return [
            'role_name.unique' => 'Nome de papel já existe',
            'slug.unique' => 'Slug já existe',
        ];
    }
}
