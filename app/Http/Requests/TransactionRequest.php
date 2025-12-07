<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class TransactionRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'sale_id' => 'integer', 'amount' => 'numeric', 'payment_method' => '', 'status' => '', 'transaction_date' => 'date', 'external_payment_id' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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