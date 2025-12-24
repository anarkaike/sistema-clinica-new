<?php

namespace App\Http\Resources;

class UserWorkScheduleResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->user_work_schedule_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'user_id' => $this->user_id,
            'day_of_week' => $this->day_of_week,
            'period_type' => $this->period_type,
            'start_time' => $this->start_time,
            'end_time' => $this->end_time,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
