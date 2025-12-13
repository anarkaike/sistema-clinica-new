<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class BusinessUnitRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'name' => 'required|string|max:255', 'email' => 'required|string|max:255|email', 'phone' => 'string|max:20|regex:/^\+?\d{10,15}$/', 'address' => 'string', 'timezone' => 'required|string|max:50', 'opening_time' => '', 'closing_time' => '', 'currency' => 'required|string|max:10', 'tax_rate' => 'numeric', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return ['email' => 'required|string|max:255|email|unique:business_units,email'];
    }

    public function updateRules(): array
    {
        return ['email' => [Rule::unique('business_units', 'email')->ignore($this->route('id'))]];
    }
}
