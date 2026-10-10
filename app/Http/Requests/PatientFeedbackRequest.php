<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PatientFeedbackRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'appointment_id' => 'integer|exists:appointments,appointment_id', 'user_patient_id' => 'required|integer|exists:user_patients,user_patient_id', 'rating' => 'integer|min:1|max:5', 'nps_score' => 'integer|min:0|max:10', 'comment' => 'string', 'is_complaint' => 'boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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
