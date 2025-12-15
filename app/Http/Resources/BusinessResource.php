<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class BusinessResource extends JsonResource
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
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'deleted_at' => $this->deleted_at,
        ];
    }
}
