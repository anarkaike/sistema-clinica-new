<?php

namespace App\Observers;

use App\Models\ServiceCategory;

class ServiceCategoryObserver
{
    /**
     * Handle the ServiceCategory "created" event.
     */
    public function created(ServiceCategory $serviceCategory): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the ServiceCategory "updated" event.
     */
    public function updated(ServiceCategory $serviceCategory): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the ServiceCategory "deleted" event.
     */
    public function deleted(ServiceCategory $serviceCategory): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
