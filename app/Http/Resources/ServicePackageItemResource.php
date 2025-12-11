<?php

namespace App\Http\Resources;

class ServicePackageItemResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->service_package_item_id ?? $this->id,
            'service_package_id' => $this->service_package_id,
            'service_id' => $this->service_id,
            'quantity' => $this->quantity,
            'unit_price' => $this->unit_price,
            'discount_amount' => $this->discount_amount,
            'total_price' => $this->total_price,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
