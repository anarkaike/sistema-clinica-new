<?php

namespace App\Listeners;

use App\Domain\Agenda\Events\AppointmentBooked;
use App\Services\NotificationService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Log;

// 📘 Docs: docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/notifications.md
class HandleAppointmentBooked implements ShouldQueue
{
    use InteractsWithQueue;

    public function __construct(
        protected NotificationService $notificationService
    ) {}

    public function handle(AppointmentBooked $event): void
    {
        $appointment = $event->appointment->fresh();

        if (! $appointment) {
            Log::warning('[HandleAppointmentBooked] Appointment not found while handling event');
            return;
        }

        if (! $appointment->business_id || ! $appointment->user_id) {
            Log::debug('[HandleAppointmentBooked] Missing business_id/user_id, skipping notification', [
                'appointment_id' => $appointment->appointment_id,
            ]);
            return;
        }

        $appointmentTime = $appointment->start_time?->format('d/m/Y H:i') ?? now()->format('d/m/Y H:i');

        $this->notificationService->notifyAppointmentCreated(
            businessId: $appointment->business_id,
            businessUnitId: $appointment->business_unit_id,
            userId: $appointment->user_id,
            appointmentTime: $appointmentTime,
            relatedEntityId: $appointment->appointment_id
        );
    }
}
