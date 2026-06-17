<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class BusinessRequest extends Request
{
    public function commonRules(): array
    {
        return ['market_vertical_id' => 'integer|exists:market_verticals,market_vertical_id', 'name' => 'string|max:255', 'plan_id' => 'integer|exists:plans,plan_id', 'domain' => 'string|max:255', 'slug' => 'string|max:100', 'colors' => 'nullable|array', 'images' => 'nullable|array', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return [
            'market_vertical_id' => ['required', 'integer', 'exists:market_verticals,market_vertical_id'],
            'name' => ['required', 'string', 'max:255', Rule::unique('businesses', 'name')],
            'domain' => ['sometimes', 'string', 'max:255', Rule::unique('businesses', 'domain')],
            'slug' => ['sometimes', 'string', 'max:100', Rule::unique('businesses', 'slug')],
        ];
    }

    public function updateRules(): array
    {
        return [
            'name' => ['sometimes', 'string', 'max:255', Rule::unique('businesses', 'name')->ignore($this->route('business'), 'business_id')],
            'domain' => ['sometimes', 'string', 'max:255', Rule::unique('businesses', 'domain')->ignore($this->route('business'), 'business_id')],
            'slug' => ['sometimes', 'string', 'max:100', Rule::unique('businesses', 'slug')->ignore($this->route('business'), 'business_id')],
        ];
    }

    public function messages(): array
    {
        return [
            'name.unique' => 'Nome de negócio já registrado',
            'domain.unique' => 'Domínio já está em uso',
            'slug.unique' => 'Slug já existe',
        ];
    }
}
