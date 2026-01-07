<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class NotificationSettingRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'business_unit_id' => 'required|integer|exists:business_units,business_unit_id',
            'business_id' => 'required|integer|exists:businesses,business_id',
            'user_id' => 'nullable|integer|exists:users,id',
            'email_alerts' => 'required|boolean',
            'msg_alerts' => 'required|boolean',
            'appointment_reminders' => 'required|boolean',
            'marketing_emails' => 'required|boolean',
            'preferences' => 'nullable|array',
        ];
    }

    public function storeRules(): array
    {
        return ['business_unit_id' => 'required|integer|exists:business_units,business_unit_id|unique:notification_settings,business_unit_id'];
    }

    public function updateRules(): array
    {
        return ['business_unit_id' => [Rule::unique('notification_settings', 'business_unit_id')->ignore($this->route('notification_setting'), 'notification_setting_id')]];
    }
}
