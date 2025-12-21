<?php

namespace App\Http\Resources;

class ApiKeyResource extends BaseResource
{
    public function toArray($request): array
    {
        $data = [
            'id' => $this->api_key_id ?? $this->id,
            'business_id' => $this->business_id,
            'name' => $this->name,
            'last_four' => $this->last_four,
            'scopes' => $this->scopes,
            'last_used_at' => $this->iso($this->last_used_at),
            'expires_at' => $this->iso($this->expires_at),
            'revoked_at' => $this->iso($this->revoked_at),
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
        ];

        // Inclui a chave plain text apenas se estiver disponível (apenas na criação)
        $plainSecret = $this->resource->getAttributes()['plain_secret'] ?? null;
        if ($plainSecret) {
            $data['secret'] = $plainSecret;
        }

        return $data;
    }
}
