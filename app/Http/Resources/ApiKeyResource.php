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

        // Sempre tenta descriptografar secret_hash para exibir a chave na UI
        // Funciona para todas as novas chaves criptografadas
        // Chaves antigas com bcrypt retornarão null e não serão incluídas
        $decrypted = $this->resource->decrypted_secret;
        if ($decrypted && is_string($decrypted) && strlen($decrypted) > 0) {
            $data['secret'] = $decrypted;
        }

        return $data;
    }
}
