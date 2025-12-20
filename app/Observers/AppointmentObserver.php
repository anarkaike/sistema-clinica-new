<?php

namespace App\Observers;

use App\Models\Appointment;
use App\Models\SystemNotification;

class AppointmentObserver
{
    /**
     * Handle the Appointment "created" event.
     */
    public function created(Appointment $appointment): void
    {
        // Criar notificação ao criar agendamento
        // TODO: Implementar criação de notificação se necessário
        // SystemNotification::create([
        //     'user_id' => $appointment->user_id,
        //     'category_lookup_id' => ...,
        //     'title' => 'Novo agendamento criado',
        //     'message' => "Agendamento para {$appointment->start_time}",
        // ]);
    }

    /**
     * Handle the Appointment "updated" event.
     */
    public function updated(Appointment $appointment): void
    {
        // Criar notificação ao atualizar agendamento se necessário
        // TODO: Implementar criação de notificação se necessário
    }

    /**
     * Handle the Appointment "deleted" event.
     */
    public function deleted(Appointment $appointment): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
