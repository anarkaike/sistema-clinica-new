<?php

namespace App\Http\Resources;

class PatientFeedbackResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->patient_feedback_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'appointment_id' => $this->appointment_id,
            'user_patient_id' => $this->user_patient_id,
            'rating' => $this->rating,
            'comment' => $this->comment,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
