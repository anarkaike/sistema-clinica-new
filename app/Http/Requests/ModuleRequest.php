<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class ModuleRequest extends Request
{
    public function commonRules(): array
    {
        return ['module_name' => 'required|string|max:100', 'module_key' => 'required|string|max:50', 'description' => 'string', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return ['module_name' => 'required|string|max:100|unique:modules,module_name', 'module_key' => 'required|string|max:50|unique:modules,module_key'];
    }

    public function updateRules(): array
    {
        return [
            'module_name' => [Rule::unique('modules', 'module_name')->ignore($this->route('module'), 'module_id')],
            'module_key' => [Rule::unique('modules', 'module_key')->ignore($this->route('module'), 'module_id')],
        ];
    }
}
