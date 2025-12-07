<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class BusinessRequest extends Request
{
    public function commonRules(): array
    {
        return ['market_vertical_id' => 'required|integer|exists:market_verticals,market_vertical_id', 'name' => 'required|string|max:255', 'plan_id' => 'integer|exists:plans,plan_id', 'domain' => 'string|max:255', 'slug' => 'string|max:100', 'colors' => '', 'images' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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