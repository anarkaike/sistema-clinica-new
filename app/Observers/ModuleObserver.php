<?php

namespace App\Observers;

use App\Models\Module;

class ModuleObserver
{
    /**
     * Handle the Module "created" event.
     */
    public function created(Module $module): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the Module "updated" event.
     */
    public function updated(Module $module): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the Module "deleted" event.
     */
    public function deleted(Module $module): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
