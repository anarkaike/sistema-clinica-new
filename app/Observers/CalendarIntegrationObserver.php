<?php

namespace App\Observers;

use App\Models\CalendarIntegration;

class CalendarIntegrationObserver
{
    /**
     * Handle the CalendarIntegration "created" event.
     */
    public function created(CalendarIntegration $calendarIntegration): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the CalendarIntegration "updated" event.
     */
    public function updated(CalendarIntegration $calendarIntegration): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the CalendarIntegration "deleted" event.
     */
    public function deleted(CalendarIntegration $calendarIntegration): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
