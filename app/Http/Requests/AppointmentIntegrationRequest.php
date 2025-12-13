<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class AppointmentIntegrationRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'appointment_id' => 'required|integer|exists:appointments,appointment_id', 'calendar_integration_id' => 'required|integer|exists:calendar_integrations,calendar_integration_id', 'external_event_id' => 'required|string|max:255', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return ['appointment_id' => 'required|integer|exists:appointments,appointment_id|unique:appointment_integrations,appointment_id', 'calendar_integration_id' => 'required|integer|exists:calendar_integrations,calendar_integration_id|unique:appointment_integrations,calendar_integration_id'];
    }

    public function updateRules(): array
    {
        return ['appointment_id' => [Rule::unique('appointment_integrations', 'appointment_id')->ignore($this->route('id'))], 'calendar_integration_id' => [Rule::unique('appointment_integrations', 'calendar_integration_id')->ignore($this->route('id'))]];
    }
}
