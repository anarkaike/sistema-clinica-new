<?php

namespace App\Observers;

use App\Models\ScheduleOverride;

class ScheduleOverrideObserver
{
    /**
     * Handle the ScheduleOverride "created" event.
     */
    public function created(ScheduleOverride $scheduleOverride): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the ScheduleOverride "updated" event.
     */
    public function updated(ScheduleOverride $scheduleOverride): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the ScheduleOverride "deleted" event.
     */
    public function deleted(ScheduleOverride $scheduleOverride): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
