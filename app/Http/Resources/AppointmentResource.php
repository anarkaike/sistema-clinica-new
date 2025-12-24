<?php

namespace App\Http\Resources;

class AppointmentResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->appointment_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'user_patient_id' => $this->user_patient_id,
            'user_id' => $this->user_id,
            'service_id' => $this->service_id,
            'sale_item_id' => $this->sale_item_id,
            'start_time' => $this->iso($this->start_time),
            'end_time' => $this->iso($this->end_time),
            'service_start_time' => $this->iso($this->service_start_time),
            'service_end_time' => $this->iso($this->service_end_time),
            'status_lookup_id' => $this->status_lookup_id,
            'source' => $this->source,
            'notes_private' => $this->notes_private,
            'notes_public' => $this->notes_public,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
