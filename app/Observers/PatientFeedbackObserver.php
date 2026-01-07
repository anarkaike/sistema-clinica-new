<?php

namespace App\Observers;

use App\Models\PatientFeedback;
use App\Services\NotificationService;
use Illuminate\Support\Facades\Log;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/notifications.md
class PatientFeedbackObserver
{
    public function __construct(
        protected NotificationService $notificationService
    ) {}

    /**
     * Handle the PatientFeedback "created" event.
     */
    public function created(PatientFeedback $patientFeedback): void
    {
        $this->notifyFeedbackReceived($patientFeedback);
    }

    /**
     * Handle the PatientFeedback "updated" event.
     */
    public function updated(PatientFeedback $patientFeedback): void
    {
        // Sem notificação para atualização de feedback
    }

    /**
     * Handle the PatientFeedback "deleted" event.
     */
    public function deleted(PatientFeedback $patientFeedback): void
    {
        // Sem notificação para exclusão de feedback
    }

    /**
     * Notifica sobre feedback recebido.
     */
    protected function notifyFeedbackReceived(PatientFeedback $patientFeedback): void
    {
        if (!$patientFeedback->business_id) {
            Log::debug("[PatientFeedbackObserver] Skipping notification: missing business_id");
            return;
        }

        // Notificar o profissional responsável pelo atendimento (se houver appointment)
        $userId = null;
        if ($patientFeedback->appointment_id) {
            $appointment = $patientFeedback->appointment;
            $userId = $appointment?->user_id;
        }

        // Se não houver usuário específico, não cria notificação individual
        if (!$userId) {
            Log::debug("[PatientFeedbackObserver] Skipping notification: no target user");
            return;
        }

        $this->notificationService->notifyPatientFeedbackReceived(
            businessId: $patientFeedback->business_id,
            businessUnitId: $patientFeedback->business_unit_id,
            userId: $userId,
            relatedEntityId: $patientFeedback->patient_feedback_id
        );
    }
}
