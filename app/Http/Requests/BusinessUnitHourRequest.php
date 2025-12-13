<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class BusinessUnitHourRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'day_of_week' => 'required|integer', 'opening_time' => '', 'closing_time' => '', 'is_closed' => 'required|boolean'];
    }

    public function storeRules(): array
    {
        return ['business_unit_id' => 'required|integer|exists:business_units,business_unit_id|unique:business_unit_hours,business_unit_id', 'day_of_week' => 'required|integer|unique:business_unit_hours,day_of_week'];
    }

    public function updateRules(): array
    {
        return ['business_unit_id' => [Rule::unique('business_unit_hours', 'business_unit_id')->ignore($this->route('id'))], 'day_of_week' => [Rule::unique('business_unit_hours', 'day_of_week')->ignore($this->route('id'))]];
    }
}
