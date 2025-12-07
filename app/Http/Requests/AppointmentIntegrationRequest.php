<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AppointmentIntegrationRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'appointment_id' => 'integer', 'calendar_integration_id' => 'integer', 'external_event_id' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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