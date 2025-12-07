<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class MarketVerticalRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => 'required|string|max:100', 'key' => 'required|string|max:50', 'is_active' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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