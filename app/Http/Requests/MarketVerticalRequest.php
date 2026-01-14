<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class MarketVerticalRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => 'required|string|max:100', 'key' => 'required|string|max:50', 'is_active' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return ['name' => 'required|string|max:100|unique:market_verticals,name', 'key' => 'required|string|max:50|unique:market_verticals,key'];
    }

    public function updateRules(): array
    {
        return [
            'name' => [Rule::unique('market_verticals', 'name')->ignore($this->route('market_vertical'), 'market_vertical_id')],
            'key' => [Rule::unique('market_verticals', 'key')->ignore($this->route('market_vertical'), 'market_vertical_id')],
        ];
    }
}
