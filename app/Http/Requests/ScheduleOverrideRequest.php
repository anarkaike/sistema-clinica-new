<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class ScheduleOverrideRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'user_id' => 'required|integer|exists:users,id', 'start_time' => 'required|date', 'end_time' => 'required|date', 'reason' => 'string|max:255', 'notes' => 'string', 'created_by' => 'integer', 'updated_by' => 'integer'];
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