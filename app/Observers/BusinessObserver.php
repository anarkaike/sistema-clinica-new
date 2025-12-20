<?php

namespace App\Observers;

use App\Models\Business;
use App\Models\BusinessUnit;

class BusinessObserver
{
    /**
     * Handle the Business "created" event.
     */
    public function created(Business $business): void
    {
        // Criar BusinessUnit padrão ao criar Business
        // TODO: Implementar criação de BusinessUnit padrão se necessário
        // BusinessUnit::create([
        //     'business_id' => $business->business_id,
        //     'name' => 'Unidade Principal',
        //     'is_active' => true,
        // ]);
    }

    /**
     * Handle the Business "updated" event.
     */
    public function updated(Business $business): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the Business "deleted" event.
     */
    public function deleted(Business $business): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
