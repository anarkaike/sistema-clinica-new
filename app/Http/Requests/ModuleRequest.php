<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ModuleRequest extends Request
{
    public function commonRules(): array
    {
        return ['module_name' => 'required|string|max:100', 'module_key' => 'required|string|max:50', 'description' => 'string', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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