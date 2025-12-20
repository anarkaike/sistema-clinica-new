<?php

namespace App\Observers;

use App\Models\ServicePackageItem;

class ServicePackageItemObserver
{
    /**
     * Handle the ServicePackageItem "created" event.
     */
    public function created(ServicePackageItem $servicePackageItem): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the ServicePackageItem "updated" event.
     */
    public function updated(ServicePackageItem $servicePackageItem): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the ServicePackageItem "deleted" event.
     */
    public function deleted(ServicePackageItem $servicePackageItem): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
