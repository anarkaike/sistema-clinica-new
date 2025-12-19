<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class BusinessUnitRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'email' => 'required|string|max:255|email',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'timezone' => 'required|string|max:50',
            'opening_time' => 'nullable',
            'closing_time' => 'nullable',
            'currency' => 'required|string|max:10',
            'tax_rate' => 'nullable|numeric',
            'hours' => 'nullable|array',
            'hours.*.day_of_week' => 'required_with:hours|integer|min:0|max:6',
            'hours.*.opening_time' => 'nullable|date_format:H:i',
            'hours.*.closing_time' => 'nullable|date_format:H:i',
            'hours.*.is_closed' => 'boolean',
        ];
    }

    public function storeRules(): array
    {
        return [
            'business_id' => 'required|integer|exists:businesses,business_id',
            'email' => 'required|string|max:255|email|unique:business_units,email'
        ];
    }

    public function updateRules(): array
    {
        return ['email' => [Rule::unique('business_units', 'email')->ignore($this->route('business_unit'), 'business_unit_id')]];
    }
}
