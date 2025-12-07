<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class RolePermissionRequest extends Request
{
    public function commonRules(): array
    {
        return ['permission_id' => 'required|integer|exists:permissions,permission_id'];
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