<?php

namespace App\Observers;

use App\Models\ApiKey;

class ApiKeyObserver
{
    /**
     * Handle the ApiKey "saving" event.
     * Remove plain_secret completamente dos atributos antes de salvar no banco.
     * O Resource poderá sempre descriptografar secret_hash para obter a chave.
     */
    public function saving(ApiKey $apiKey): void
    {
        // Remove plain_secret dos atributos antes de salvar no banco
        // Usa unset() direto no array de atributos para garantir remoção
        if (isset($apiKey->getAttributes()['plain_secret'])) {
            $attributes = $apiKey->getAttributes();
            unset($attributes['plain_secret']);
            $apiKey->setRawAttributes($attributes);
        }
    }

    /**
     * Handle the ApiKey "created" event.
     */
    public function created(ApiKey $apiKey): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the ApiKey "updated" event.
     */
    public function updated(ApiKey $apiKey): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the ApiKey "deleted" event.
     */
    public function deleted(ApiKey $apiKey): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
