<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class AppointmentRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_patient_id' => 'required|integer|exists:user_patients,user_patient_id', 'business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'user_id' => 'required|integer|exists:users,id', 'service_id' => 'required|integer|exists:services,service_id', 'sale_item_id' => 'integer|exists:sale_items,sale_item_id', 'start_time' => 'required|date', 'end_time' => 'required|date', 'service_start_time' => 'date', 'service_end_time' => 'date', 'status' => 'required|string|max:255', 'source' => 'string|max:255', 'notes_private' => 'string', 'notes_public' => 'string', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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