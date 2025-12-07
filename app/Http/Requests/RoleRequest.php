<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class RoleRequest extends Request
{
    public function commonRules(): array
    {
        return ['role_name' => 'required|string|max:255', 'slug' => 'required|string|max:255', 'description' => 'string'];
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