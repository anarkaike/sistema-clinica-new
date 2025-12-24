<?php

namespace App\Http\Resources;

class MembershipResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->membership_id ?? $this->id,
            'user_id' => $this->user_id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'role_id' => $this->role_id,
            'status' => $this->status,
            'role' => $this->whenLoaded('role', fn () => new RoleResource($this->role)),
            'business_unit' => $this->whenLoaded('businessUnit', fn () => new BusinessUnitResource($this->businessUnit)),
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
