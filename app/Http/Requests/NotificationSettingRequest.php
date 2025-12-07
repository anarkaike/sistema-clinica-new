<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class NotificationSettingRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_unit_id' => 'integer', 'business_id' => 'integer', 'user_id' => 'integer', 'email_alerts' => 'boolean', 'msg_alerts' => 'boolean', 'appointment_reminders' => 'boolean', 'marketing_emails' => 'boolean'];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [];
    }
}