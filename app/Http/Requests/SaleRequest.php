<?php

namespace App\Http\Requests;

use App\Domain\Finance\ValueObjects\PaymentMethod;
use Orion\Http\Requests\Request;

class SaleRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'business_id' => 'required|integer|exists:businesses,business_id',
            'business_unit_id' => 'required|integer|exists:business_units,business_unit_id',
            'user_patient_id' => 'required|integer|exists:user_patients,user_patient_id',
            'total_amount' => 'required|numeric|min:0',
            'discount_amount' => 'required|numeric|min:0|lte:total_amount',
            'final_amount' => 'required|numeric|min:0',
            'payment_method' => 'required|string|in:'.implode(',', PaymentMethod::SUPPORTED),
            'payment_metadata' => 'array',
            'installment_plan' => 'nullable|array',
            'items' => 'required|array|min:1',
            'items.*.service_id' => 'required|integer|exists:services,service_id',
            'items.*.quantity' => 'integer|min:1',
            'items.*.unit_price' => 'required|numeric',
            'items.*.total_price' => 'required|numeric',
            'items.*.notes' => 'nullable|string',
            'status_lookup_id' => 'nullable|integer|exists:lookups,lookup_id',
            'notes' => 'string',
            'created_by' => 'integer',
            'updated_by' => 'integer',
            'deleted_by' => 'integer',
        ];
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
