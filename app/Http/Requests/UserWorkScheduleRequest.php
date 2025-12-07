<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class UserWorkScheduleRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'user_id' => 'required|integer|exists:users,id', 'day_of_week' => 'required|integer', 'period_type' => 'required|string|max:20', 'start_time' => 'required', 'end_time' => 'required', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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