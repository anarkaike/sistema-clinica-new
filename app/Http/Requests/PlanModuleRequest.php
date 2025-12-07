<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class PlanModuleRequest extends Request
{
    public function commonRules(): array
    {
        return ['module_id' => 'required|integer|exists:modules,module_id', 'created_by' => 'integer'];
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