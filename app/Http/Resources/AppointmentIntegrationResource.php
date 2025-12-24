<?php

namespace App\Http\Resources;

class AppointmentIntegrationResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->appointment_integration_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'appointment_id' => $this->appointment_id,
            'calendar_integration_id' => $this->calendar_integration_id,
            'external_event_id' => $this->external_event_id,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
