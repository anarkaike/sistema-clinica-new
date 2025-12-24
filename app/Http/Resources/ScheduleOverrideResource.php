<?php

namespace App\Http\Resources;

class ScheduleOverrideResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->schedule_override_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'user_id' => $this->user_id,
            'start_time' => $this->iso($this->start_time),
            'end_time' => $this->iso($this->end_time),
            'reason' => $this->reason,
            'notes' => $this->notes,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
        ];
    }
}
