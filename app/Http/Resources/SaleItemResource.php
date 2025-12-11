<?php

namespace App\Http\Resources;

class SaleItemResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->sale_item_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'sale_id' => $this->sale_id,
            'service_id' => $this->service_id,
            'quantity' => $this->quantity,
            'unit_price' => $this->unit_price,
            'total_price' => $this->total_price,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
