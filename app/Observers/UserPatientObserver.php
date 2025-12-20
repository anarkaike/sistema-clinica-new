<?php

namespace App\Observers;

use App\Models\UserPatient;

class UserPatientObserver
{
    /**
     * Handle the UserPatient "created" event.
     */
    public function created(UserPatient $userPatient): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the UserPatient "updated" event.
     */
    public function updated(UserPatient $userPatient): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the UserPatient "deleted" event.
     */
    public function deleted(UserPatient $userPatient): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
