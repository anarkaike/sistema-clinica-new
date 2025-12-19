<?php

namespace App\Http\Resources;

class UserResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id'            => $this->id,
            'name'          => $this->name,
            'email'         => $this->email,
            'phone'         => $this->phone,
            'full_name'     => $this->full_name,
            'cpf'           => $this->cpf,
            'birth_date'    => optional($this->birth_date)->toDateString(),
            'avatar_url'    => $this->avatar_url,
            'is_active'     => (bool) $this->is_active,
            'created_at'    => $this->iso($this->created_at),
            'updated_at'    => $this->iso($this->updated_at),
        ];
    }
}
