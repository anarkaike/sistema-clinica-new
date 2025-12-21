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

        // Inclui a chave plain text se estiver disponível (apenas na criação)
        $plainSecret = $this->resource->getAttributes()['plain_secret'] ?? null;
        if ($plainSecret && is_string($plainSecret) && strlen($plainSecret) > 0) {
            $data['secret'] = $plainSecret;
        } else {
            // Sempre tenta descriptografar a chave armazenada para exibir na UI
            try {
                $decrypted = $this->resource->decrypted_secret;
                if ($decrypted && is_string($decrypted) && strlen($decrypted) > 0) {
                    $data['secret'] = $decrypted;
                }
            } catch (\Exception $e) {
                // Se não conseguir descriptografar (ex: chave antiga com bcrypt), não inclui a chave
            }
        }

        return $data;
    }
}
