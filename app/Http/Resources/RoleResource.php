<?php

namespace App\Http\Resources;

class RoleResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->role_id ?? $this->id,
            'role_name' => $this->role_name,
            'slug' => $this->slug,
            'description' => $this->description,
            'is_admin_saas' => $this->is_admin_saas ?? false,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
        ];
    }
}
