<?php

namespace App\Observers;

use App\Models\PlanModule;

class PlanModuleObserver
{
    /**
     * Handle the PlanModule "created" event.
     */
    public function created(PlanModule $planModule): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the PlanModule "updated" event.
     */
    public function updated(PlanModule $planModule): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the PlanModule "deleted" event.
     */
    public function deleted(PlanModule $planModule): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
