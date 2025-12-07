<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class PatientFeedbackRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'appointment_id' => 'integer', 'user_patient_id' => 'integer', 'rating' => 'integer', 'comment' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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