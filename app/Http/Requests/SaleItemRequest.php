<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class SaleItemRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'sale_id' => 'integer', 'service_id' => 'integer', 'quantity' => 'integer', 'unit_price' => 'numeric', 'total_price' => 'numeric', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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