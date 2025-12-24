<?php

namespace App\Http\Resources;

class AnamnesisAnswerResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->anamnesis_answer_id ?? $this->id,
            'business_id' => $this->business_id,
            'user_patient_id' => $this->user_patient_id,
            'anamnesis_question_id' => $this->anamnesis_question_id,
            'answer_value' => $this->answer_value,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
