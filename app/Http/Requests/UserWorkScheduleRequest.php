<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class UserWorkScheduleRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'user_id' => 'integer', 'day_of_week' => 'integer', 'period_type' => '', 'start_time' => '', 'end_time' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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