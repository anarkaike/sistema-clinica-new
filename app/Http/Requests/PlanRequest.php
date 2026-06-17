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
        return [
            'name' => ['required', 'string', 'max:100', Rule::unique('plans', 'name')],
            'description' => ['sometimes', 'nullable', 'string'],
            'price' => ['sometimes', 'numeric', 'min:0'],
            'billing_cycle' => ['sometimes', 'string', 'max:255'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }

    public function updateRules(): array
    {
        return [
            'name' => ['sometimes', 'string', 'max:100', Rule::unique('plans', 'name')->ignore($this->route('plan'), 'plan_id')],
            'description' => ['sometimes', 'nullable', 'string'],
            'price' => ['sometimes', 'numeric', 'min:0'],
            'billing_cycle' => ['sometimes', 'string', 'max:255'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.unique' => 'Nome de plano já existe',
            'price.min' => 'Preço não pode ser negativo',
        ];
    }
}
