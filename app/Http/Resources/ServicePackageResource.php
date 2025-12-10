<?php

namespace App\Http\Resources;

class ServicePackageResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->service_package_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'name' => $this->name,
            'description' => $this->description,
            'total_price' => (float) $this->total_price,
            'discount_amount' => (float) $this->discount_amount,
            'is_active' => (bool) $this->is_active,
            'items_count' => $this->relationLoaded('servicePackageItems') ? $this->servicePackageItems->count() : null,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
