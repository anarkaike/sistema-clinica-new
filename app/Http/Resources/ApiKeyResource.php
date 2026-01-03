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

        // Apenas inclui o secret quando a chave acabou de ser criada
        // (o observer injeta plain_secret durante a criação). Para updates,
        // o secret nunca deve aparecer.
        if ($this->resource->wasRecentlyCreated || $this->resource->offsetExists('plain_secret')) {
            $secret = $this->resource->decrypted_secret;
            if ($secret !== null) {
                $data['secret'] = $secret;
            }
        }

        return $data;
    }
}
