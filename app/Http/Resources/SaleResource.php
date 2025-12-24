<?php

namespace App\Http\Resources;

class SaleResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->sale_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'user_patient_id' => $this->user_patient_id,
            'total_amount' => $this->total_amount,
            'discount_amount' => $this->discount_amount,
            'final_amount' => $this->final_amount,
            'status_lookup_id' => $this->status_lookup_id,
            'notes' => $this->notes,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
