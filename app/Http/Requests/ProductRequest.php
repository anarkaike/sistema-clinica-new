<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class ProductRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'business_id' => 'required|exists:businesses,business_id',
            'name' => 'string|required',
            'sku' => 'string|nullable',
            'description' => 'string|nullable',
            'price' => 'numeric|required',
            'is_active' => 'boolean|required',
            'created_by' => 'integer|nullable',
            'updated_by' => 'integer|nullable',
            'deleted_by' => 'integer|nullable',

        ];
    }

    public function storeRules(): array
    {
        return [
            'sku' => 'string|nullable|unique:products,sku',

        ];
    }

    public function updateRules(): array
    {
        return [
            'sku' => Rule::unique('products', 'sku')->ignore($this->route('id'), 'product_id'),

        ];
    }
}
