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

        // Apenas inclui o secret se ele estiver disponível em texto plano no modelo
        // (Geralmente apenas após a criação inicial)
        if ($this->resource->offsetExists('plain_secret')) {
            $data['secret'] = $this->resource->offsetGet('plain_secret');
        } elseif ($this->resource->decrypted_secret && config('app.env') !== 'production' && $request->has('include_secret')) {
            // Backup/Debug mode para ambiente de desenvolvimento se solicitado explicitamente
            $data['secret'] = $this->resource->decrypted_secret;
        }

        return $data;
    }
}
