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
        return ['market_vertical_id' => 'required|integer|exists:market_verticals,market_vertical_id', 'name' => 'required|string|max:255|unique:businesses,name', 'domain' => 'string|max:255|unique:businesses,domain', 'slug' => 'string|max:100|unique:businesses,slug'];
    }

    public function updateRules(): array
    {
        return [
            'name' => [Rule::unique('businesses', 'name')->ignore($this->route('business'), 'business_id')],
            'domain' => [Rule::unique('businesses', 'domain')->ignore($this->route('business'), 'business_id')],
            'slug' => [Rule::unique('businesses', 'slug')->ignore($this->route('business'), 'business_id')],
        ];
    }
}
