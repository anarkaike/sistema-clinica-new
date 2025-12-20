<?php

namespace App\Observers;

use App\Models\ProfessionalService;

class ProfessionalServiceObserver
{
    /**
     * Handle the ProfessionalService "created" event.
     */
    public function created(ProfessionalService $professionalService): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the ProfessionalService "updated" event.
     */
    public function updated(ProfessionalService $professionalService): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the ProfessionalService "deleted" event.
     */
    public function deleted(ProfessionalService $professionalService): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
