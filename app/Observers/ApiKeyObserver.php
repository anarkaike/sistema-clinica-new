<?php

namespace App\Observers;

use App\Models\ApiKey;

class ApiKeyObserver
{
    /**
     * Handle the ApiKey "saving" event.
     * Remove plain_secret dos atributos dirty para evitar que seja salvo no banco.
     * Mantém no modelo para o Resource acessar, mas garante que não seja persistido.
     */
    public function saving(ApiKey $apiKey): void
    {
        // Garante que plain_secret não seja salvo (já está em $guarded, mas removemos dos dirty)
        if ($apiKey->isDirty('plain_secret')) {
            $apiKey->syncOriginalAttribute('plain_secret');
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
