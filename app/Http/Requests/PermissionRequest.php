<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class PermissionRequest extends Request
{
    public function commonRules(): array
    {
        return ['permission_name' => 'required|string|max:100', 'slug' => 'required|string|max:255', 'description' => 'string'];
    }

    public function storeRules(): array
    {
        return [
            'permission_name' => ['required', 'string', 'max:100', Rule::unique('permissions', 'permission_name')],
            'slug' => ['required', 'string', 'max:255', Rule::unique('permissions', 'slug')],
        ];
    }

    public function updateRules(): array
    {
        return [
            'permission_name' => ['sometimes', 'string', 'max:100', Rule::unique('permissions', 'permission_name')->ignore($this->route('permission'), 'permission_id')],
            'slug' => ['sometimes', 'string', 'max:255', Rule::unique('permissions', 'slug')->ignore($this->route('permission'), 'permission_id')],
        ];
    }

    public function messages(): array
    {
        return [
            'permission_name.unique' => 'Nome de permissão já existe',
            'slug.unique' => 'Slug já existe',
        ];
    }
}
