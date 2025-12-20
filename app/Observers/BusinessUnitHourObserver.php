<?php

namespace App\Observers;

use App\Models\BusinessUnitHour;

class BusinessUnitHourObserver
{
    /**
     * Handle the BusinessUnitHour "created" event.
     */
    public function created(BusinessUnitHour $businessUnitHour): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the BusinessUnitHour "updated" event.
     */
    public function updated(BusinessUnitHour $businessUnitHour): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the BusinessUnitHour "deleted" event.
     */
    public function deleted(BusinessUnitHour $businessUnitHour): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
