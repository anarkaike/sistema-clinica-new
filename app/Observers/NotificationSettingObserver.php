<?php

namespace App\Observers;

use App\Models\NotificationSetting;

class NotificationSettingObserver
{
    /**
     * Handle the NotificationSetting "created" event.
     */
    public function created(NotificationSetting $notificationSetting): void
    {
        // Lógica adicional após criação se necessário
    }

    /**
     * Handle the NotificationSetting "updated" event.
     */
    public function updated(NotificationSetting $notificationSetting): void
    {
        // Lógica adicional após atualização se necessário
    }

    /**
     * Handle the NotificationSetting "deleted" event.
     */
    public function deleted(NotificationSetting $notificationSetting): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
