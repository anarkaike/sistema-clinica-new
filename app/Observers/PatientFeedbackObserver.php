<?php

namespace App\Observers;

use App\Models\PatientFeedback;

class PatientFeedbackObserver
{
    /**
     * Handle the PatientFeedback "created" event.
     */
    public function created(PatientFeedback $patientFeedback): void
    {
        // Criar notificação ao criar feedback
        // TODO: Implementar criação de notificação se necessário
    }

    /**
     * Handle the PatientFeedback "updated" event.
     */
    public function updated(PatientFeedback $patientFeedback): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the PatientFeedback "deleted" event.
     */
    public function deleted(PatientFeedback $patientFeedback): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
