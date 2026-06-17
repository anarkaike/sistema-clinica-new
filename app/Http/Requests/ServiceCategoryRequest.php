<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ServiceCategoryRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function commonRules(): array
    {
        return [
            'market_vertical_id' => 'integer|exists:market_verticals,market_vertical_id',
            'business_id' => 'integer|exists:businesses,business_id',
            'business_unit_id' => 'integer|exists:business_units,business_unit_id',
            'name' => 'required|string|max:255',
            'image' => 'nullable|string|max:500',
            'color' => 'nullable|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'icon' => 'nullable|string|max:100',
            'is_active' => 'required|boolean',
            'created_by' => 'integer',
            'updated_by' => 'integer',
            'deleted_by' => 'integer'
        ];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [
            'name' => 'sometimes|string|max:255',
            'image' => 'sometimes|nullable|string|max:500',
            'color' => 'sometimes|nullable|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'icon' => 'sometimes|nullable|string|max:100',
            'is_active' => 'sometimes|boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'color.regex' => 'Cor deve ser um código hexadecimal válido (ex: #FF5733)',
        ];
    }
}
