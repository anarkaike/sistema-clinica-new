<?php

namespace App\Http\Resources;

class BusinessUnitHourResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->business_unit_hour_id ?? $this->id,
            'business_unit_id' => $this->business_unit_id,
            'day_of_week' => $this->day_of_week,
            'opening_time' => $this->opening_time,
            'closing_time' => $this->closing_time,
            'is_closed' => $this->is_closed,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
        ];
    }
}
