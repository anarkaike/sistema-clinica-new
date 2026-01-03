<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class UserWorkScheduleRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'user_id' => 'required|integer|exists:users,id', 'day_of_week' => 'required|integer', 'period_type' => 'required|string|max:20', 'start_time' => 'required', 'end_time' => 'required', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return [
            'business_id' => [
                'required',
                'integer',
                'exists:businesses,business_id',
                Rule::unique('user_work_schedules')->where(function ($query) {
                    return $query->where('business_unit_id', $this->business_unit_id)
                        ->where('user_id', $this->user_id)
                        ->where('day_of_week', $this->day_of_week)
                        ->where('period_type', $this->period_type);
                }),
            ],
            'business_unit_id' => 'required|integer|exists:business_units,business_unit_id',
            'user_id' => 'required|integer|exists:users,id',
            'day_of_week' => 'required|integer',
            'period_type' => 'required|string|max:20',
        ];
    }

    public function updateRules(): array
    {
        return [
            'business_id' => [
                Rule::unique('user_work_schedules')->where(function ($query) {
                    return $query->where('business_unit_id', $this->business_unit_id)
                        ->where('user_id', $this->user_id)
                        ->where('day_of_week', $this->day_of_week)
                        ->where('period_type', $this->period_type);
                })->ignore($this->route('user_work_schedule'), 'user_work_schedule_id'),
            ],
        ];
    }
}
