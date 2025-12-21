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
        // Remove plain_secret completamente para evitar que seja incluído no INSERT
        // O Resource sempre pode descriptografar secret_hash para exibir a chave
        if ($apiKey->offsetExists('plain_secret')) {
            $apiKey->offsetUnset('plain_secret');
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
