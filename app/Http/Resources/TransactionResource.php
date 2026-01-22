<?php

namespace App\Http\Resources;

class TransactionResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->transaction_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'sale_id' => $this->sale_id,
            'amount' => $this->amount,
            'payment_method' => $this->payment_method,
            'status_lookup_id' => $this->status_lookup_id,
            'status' => $this->whenLoaded('status', fn () => $this->status->label),
            'transaction_date' => $this->iso($this->transaction_date),
            'external_payment_id' => $this->external_payment_id,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
