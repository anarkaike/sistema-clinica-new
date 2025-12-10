<?php

namespace App\Http\Resources;

class PatientResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->user_patient_id ?? $this->id,
            'user_id' => $this->user_id,
            'name' => $this->user?->name,
            'email' => $this->user?->email,
            'phone' => $this->user?->phone,
            'emergency_contact_name' => $this->emergency_contact_name,
            'emergency_contact_phone' => $this->emergency_contact_phone,
            'origin' => $this->origin,
            'updated_at' => $this->iso($this->updated_at),
        ];
    }
}
