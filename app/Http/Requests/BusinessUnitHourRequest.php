<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class BusinessUnitHourRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_unit_id' => 'integer', 'day_of_week' => 'integer', 'opening_time' => '', 'closing_time' => '', 'is_closed' => 'boolean'];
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