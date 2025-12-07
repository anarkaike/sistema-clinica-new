<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class BusinessUnitHourRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'day_of_week' => 'required|integer', 'opening_time' => '', 'closing_time' => '', 'is_closed' => 'required|boolean'];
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