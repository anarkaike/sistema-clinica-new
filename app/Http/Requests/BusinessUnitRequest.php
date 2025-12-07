<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class BusinessUnitRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'name' => '', 'email' => '', 'phone' => '', 'address' => '', 'timezone' => '', 'opening_time' => '', 'closing_time' => '', 'currency' => '', 'tax_rate' => 'numeric', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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