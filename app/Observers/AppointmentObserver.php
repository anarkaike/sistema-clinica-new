<?php

namespace App\Observers;

use App\Models\Appointment;
use App\Services\NotificationService;
use Illuminate\Support\Facades\Log;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/notifications.md
class AppointmentObserver
{
    public function __construct(
        protected NotificationService $notificationService
    ) {}

    /**
     * Handle the Appointment "created" event.
     */
    public function created(Appointment $appointment): void
    {
        $this->createAppointmentNotification($appointment, 'created');
    }

    /**
     * Handle the Appointment "updated" event.
     */
    public function updated(Appointment $appointment): void
    {
        // Notificar apenas se houve mudança significativa (status, horário)
        if ($appointment->wasChanged(['start_time', 'end_time', 'status_lookup_id'])) {
            $this->createAppointmentNotification($appointment, 'updated');
        }
    }

    /**
     * Handle the Appointment "deleted" event.
     */
    public function deleted(Appointment $appointment): void
    {
        $this->createAppointmentNotification($appointment, 'cancelled');
    }

    /**
     * Cria notificação de agendamento.
     */
    protected function createAppointmentNotification(Appointment $appointment, string $action): void
    {
        if (!$appointment->user_id || !$appointment->business_id) {
            Log::debug("[AppointmentObserver] Skipping notification: missing user_id or business_id");
            return;
        }

        $appointmentTime = $appointment->start_time?->format('d/m/Y H:i') ?? 'data não definida';

        match ($action) {
            'created' => $this->notificationService->notifyAppointmentCreated(
                businessId: $appointment->business_id,
                businessUnitId: $appointment->business_unit_id,
                userId: $appointment->user_id,
                appointmentTime: $appointmentTime,
                relatedEntityId: $appointment->appointment_id
            ),
            'updated' => $this->notificationService->notifyAppointmentUpdated(
                businessId: $appointment->business_id,
                businessUnitId: $appointment->business_unit_id,
                userId: $appointment->user_id,
                appointmentTime: $appointmentTime,
                relatedEntityId: $appointment->appointment_id
            ),
            'cancelled' => $this->notificationService->notifyAppointmentCancelled(
                businessId: $appointment->business_id,
                businessUnitId: $appointment->business_unit_id,
                userId: $appointment->user_id,
                appointmentTime: $appointmentTime,
                relatedEntityId: $appointment->appointment_id
            ),
            default => null,
        };
    }
}
