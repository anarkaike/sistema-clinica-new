<?php

namespace App\Http\Resources;

class NotificationSettingResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->notification_setting_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'user_id' => $this->user_id,
            'email_alerts' => (bool) $this->email_alerts,
            'msg_alerts' => (bool) $this->msg_alerts,
            'appointment_reminders' => (bool) $this->appointment_reminders,
            'marketing_emails' => (bool) $this->marketing_emails,
            'preferences' => $this->preferences ?? [],
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
