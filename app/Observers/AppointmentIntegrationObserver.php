<?php

namespace App\Observers;

use App\Models\AppointmentIntegration;

class AppointmentIntegrationObserver
{
    /**
     * Handle the AppointmentIntegration "created" event.
     */
    public function created(AppointmentIntegration $appointmentIntegration): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the AppointmentIntegration "updated" event.
     */
    public function updated(AppointmentIntegration $appointmentIntegration): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the AppointmentIntegration "deleted" event.
     */
    public function deleted(AppointmentIntegration $appointmentIntegration): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
