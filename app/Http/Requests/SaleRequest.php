<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class SaleRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'user_patient_id' => 'required|integer|exists:user_patients,user_patient_id', 'total_amount' => 'required|numeric', 'discount_amount' => 'required|numeric', 'final_amount' => 'required|numeric', 'status_lookup_id' => 'nullable|integer|exists:lookups,lookup_id', 'notes' => 'string', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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
