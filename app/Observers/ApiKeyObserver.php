<?php

namespace App\Observers;

use App\Models\ApiKey;

class ApiKeyObserver
{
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
