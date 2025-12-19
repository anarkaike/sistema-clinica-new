<?php

namespace App\Http\Resources;

class BusinessUnitResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->business_unit_id ?? $this->id,
            'business_id' => $this->business_id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'address' => $this->address,
            'timezone' => $this->timezone,
            'opening_time' => $this->opening_time,
            'closing_time' => $this->closing_time,
            'currency' => $this->currency,
            'tax_rate' => $this->tax_rate,
            'hours' => BusinessUnitHourResource::collection($this->whenLoaded('businessUnitHours')),
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
