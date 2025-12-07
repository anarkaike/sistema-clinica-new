<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AppointmentRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_patient_id' => 'integer', 'business_id' => 'integer', 'business_unit_id' => 'integer', 'user_id' => 'integer', 'service_id' => 'integer', 'sale_item_id' => 'integer', 'start_time' => 'date', 'end_time' => 'date', 'service_start_time' => 'date', 'service_end_time' => 'date', 'status' => '', 'source' => '', 'notes_private' => '', 'notes_public' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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