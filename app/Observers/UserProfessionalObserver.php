<?php

namespace App\Observers;

use App\Models\UserProfessional;

class UserProfessionalObserver
{
    /**
     * Handle the UserProfessional "created" event.
     */
    public function created(UserProfessional $userProfessional): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the UserProfessional "updated" event.
     */
    public function updated(UserProfessional $userProfessional): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the UserProfessional "deleted" event.
     */
    public function deleted(UserProfessional $userProfessional): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
