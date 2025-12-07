<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AppointmentIntegrationRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'appointment_id' => 'required|integer|exists:appointments,appointment_id', 'calendar_integration_id' => 'required|integer|exists:calendar_integrations,calendar_integration_id', 'external_event_id' => 'required|string|max:255', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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