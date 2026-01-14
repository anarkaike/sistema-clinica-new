<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class PlanRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => 'required|string|max:100', 'description' => 'string', 'price' => 'numeric', 'billing_cycle' => 'string|max:255', 'is_active' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return ['name' => 'required|string|max:100|unique:plans,name'];
    }

    public function updateRules(): array
    {
        return ['name' => [Rule::unique('plans', 'name')->ignore($this->route('plan'), 'plan_id')]];
    }
}
