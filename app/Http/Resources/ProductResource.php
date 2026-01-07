<?php

namespace App\Http\Resources;

class ProductResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->product_id ?? $this->id,
            'business_id' => $this->business_id,
            'name' => $this->name,
            'sku' => $this->sku,
            'description' => $this->description,
            'price' => $this->price,
            'is_active' => $this->is_active,
            'created_by' => $this->created_by,
            'updated_by' => $this->updated_by,
            'deleted_by' => $this->deleted_by,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),

        ];
    }
}
