<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ServiceCategoryRequest extends Request
{
    public function commonRules(): array
    {
        return ['market_vertical_id' => 'integer', 'business_id' => 'integer', 'business_unit_id' => 'integer', 'name' => '', 'is_active' => 'boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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