<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PermissionRequest extends Request
{
    public function commonRules(): array
    {
        return ['permission_name' => 'required|string|max:100', 'slug' => 'required|string|max:255', 'description' => 'string'];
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