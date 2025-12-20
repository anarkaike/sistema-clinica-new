<?php

namespace App\Observers;

use App\Models\SystemNotification;

class SystemNotificationObserver
{
    /**
     * Handle the SystemNotification "created" event.
     */
    public function created(SystemNotification $systemNotification): void
    {
        // Lógica adicional após criação se necessário
        // Ex: Enviar notificação push, email, etc.
    }

    /**
     * Handle the SystemNotification "updated" event.
     */
    public function updated(SystemNotification $systemNotification): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the SystemNotification "deleted" event.
     */
    public function deleted(SystemNotification $systemNotification): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
