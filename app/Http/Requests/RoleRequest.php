<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class RoleRequest extends Request
{
    public function commonRules(): array
    {
        return ['role_name' => '', 'slug' => '', 'description' => ''];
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