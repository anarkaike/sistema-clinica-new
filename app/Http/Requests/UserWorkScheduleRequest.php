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
        return ['business_id' => 'required|integer|exists:businesses,business_id|unique:user_work_schedules,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id|unique:user_work_schedules,business_unit_id', 'user_id' => 'required|integer|exists:users,id|unique:user_work_schedules,user_id', 'day_of_week' => 'required|integer|unique:user_work_schedules,day_of_week', 'period_type' => 'required|string|max:20|unique:user_work_schedules,period_type'];
    }

    public function updateRules(): array
    {
        return ['business_id' => [Rule::unique('user_work_schedules', 'business_id')->ignore($this->route('id'))], 'business_unit_id' => [Rule::unique('user_work_schedules', 'business_unit_id')->ignore($this->route('id'))], 'user_id' => [Rule::unique('user_work_schedules', 'user_id')->ignore($this->route('id'))], 'day_of_week' => [Rule::unique('user_work_schedules', 'day_of_week')->ignore($this->route('id'))], 'period_type' => [Rule::unique('user_work_schedules', 'period_type')->ignore($this->route('id'))]];
    }
}
