<?php

namespace App\Http\Resources;

class PatientResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->user_patient_id ?? $this->id,
            'user_id' => $this->user_id,
            // Campos do user (relacionamento)
            'name' => $this->user?->name ?? $this->user?->full_name,
            'full_name' => $this->user?->full_name,
            'email' => $this->user?->email,
            'phone' => $this->user?->phone,
            'cpf' => $this->user?->cpf,
            'birth_date' => $this->user?->birth_date ? $this->iso($this->user->birth_date) : null,
            'avatar_url' => $this->user?->avatar_url,
            'is_active' => $this->user?->is_active ?? true,
            'initials' => $this->user?->initials ?? ($this->user?->name ? strtoupper(substr($this->user->name, 0, 2)) : null),
            // Campos específicos de user_patients
            'emergency_contact_name' => $this->emergency_contact_name,
            'emergency_contact_phone' => $this->emergency_contact_phone,
            'notes_private' => $this->notes_private,
            'notes_public' => $this->notes_public,
            'origin' => $this->origin,
            'origin_lookup_id' => $this->origin_lookup_id,
            // Endereço
            'address_street' => $this->address_street,
            'address_number' => $this->address_number,
            'address_complement' => $this->address_complement,
            'address_neighborhood' => $this->address_neighborhood,
            'address_city' => $this->address_city,
            'address_state' => $this->address_state,
            'address_zip_code' => $this->address_zip_code,
            // Timestamps
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->deleted_at ? $this->iso($this->deleted_at) : null,
        ];
    }
}
