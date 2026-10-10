<?php

namespace App\Http\Resources;

class BusinessResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->business_id,
            'business_id' => $this->business_id,
            'market_vertical_id' => $this->market_vertical_id,
            'name' => $this->name,
            'plan_id' => $this->plan_id,
            'domain' => $this->domain,
            'slug' => $this->slug,
            'colors' => $this->colors,
            'images' => $this->images,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
