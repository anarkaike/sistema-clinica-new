<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ScheduleOverrideRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'user_id' => 'integer', 'start_time' => 'date', 'end_time' => 'date', 'reason' => '', 'notes' => '', 'created_by' => 'integer', 'updated_by' => 'integer'];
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