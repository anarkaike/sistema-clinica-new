<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class SaleRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'user_patient_id' => 'integer', 'total_amount' => 'numeric', 'discount_amount' => 'numeric', 'final_amount' => 'numeric', 'status' => '', 'notes' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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