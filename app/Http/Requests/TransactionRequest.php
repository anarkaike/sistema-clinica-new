<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class TransactionRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'sale_id' => 'required|integer|exists:sales,sale_id', 'amount' => 'required|numeric', 'payment_method' => 'required|string|max:255', 'status_lookup_id' => 'integer|exists:lookups,lookup_id', 'transaction_date' => 'required|date', 'external_payment_id' => 'string|max:255', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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
