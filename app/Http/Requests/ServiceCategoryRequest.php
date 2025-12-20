<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ServiceCategoryRequest extends Request
{
    public function commonRules(): array
    {
        return ['market_vertical_id' => 'integer|exists:market_verticals,market_vertical_id', 'business_id' => 'integer|exists:businesses,business_id', 'business_unit_id' => 'integer|exists:business_units,business_unit_id', 'name' => 'required|string|max:255', 'is_active' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [
            'name' => 'sometimes|string|max:255',
            'is_active' => 'sometimes|boolean',
        ];
    }
}
