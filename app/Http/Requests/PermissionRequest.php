<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PermissionRequest extends Request
{
    public function commonRules(): array
    {
        return ['permission_name' => '', 'slug' => '', 'description' => ''];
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