<?php

namespace App\Observers;

use App\Models\ServicePackage;

class ServicePackageObserver
{
    /**
     * Handle the ServicePackage "created" event.
     */
    public function created(ServicePackage $servicePackage): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the ServicePackage "updated" event.
     */
    public function updated(ServicePackage $servicePackage): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the ServicePackage "deleted" event.
     */
    public function deleted(ServicePackage $servicePackage): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
