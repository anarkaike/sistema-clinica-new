<?php

namespace App\Observers;

use App\Models\BusinessUnit;

class BusinessUnitObserver
{
    /**
     * Handle the BusinessUnit "created" event.
     */
    public function created(BusinessUnit $businessUnit): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the BusinessUnit "updated" event.
     */
    public function updated(BusinessUnit $businessUnit): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the BusinessUnit "deleted" event.
     */
    public function deleted(BusinessUnit $businessUnit): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
