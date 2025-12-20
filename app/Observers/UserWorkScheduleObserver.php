<?php

namespace App\Observers;

use App\Models\UserWorkSchedule;

class UserWorkScheduleObserver
{
    /**
     * Handle the UserWorkSchedule "created" event.
     */
    public function created(UserWorkSchedule $userWorkSchedule): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the UserWorkSchedule "updated" event.
     */
    public function updated(UserWorkSchedule $userWorkSchedule): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the UserWorkSchedule "deleted" event.
     */
    public function deleted(UserWorkSchedule $userWorkSchedule): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
