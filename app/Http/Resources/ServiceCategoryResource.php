<?php

namespace App\Http\Resources;

class ServiceCategoryResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->service_categorie_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'market_vertical_id' => $this->market_vertical_id,
            'name' => $this->name,
            'image' => $this->image,
            'color' => $this->color,
            'icon' => $this->icon,
            'is_active' => (bool) $this->is_active,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
