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
        // Debug: verificar se plain_secret existe
        if ($apiKey->offsetExists('plain_secret')) {
            \Log::info('ApiKeyObserver: Removing plain_secret before save');
            $apiKey->offsetUnset('plain_secret');
        } else {
            \Log::info('ApiKeyObserver: plain_secret not found');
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
