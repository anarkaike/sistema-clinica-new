<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class ServicePackageItemRequest extends Request
{
    public function commonRules(): array
    {
        return ['service_package_id' => 'required|integer|exists:service_packages,service_package_id', 'service_id' => 'required|integer|exists:services,service_id', 'quantity' => 'required|integer', 'unit_price' => 'required|numeric', 'discount_amount' => 'numeric', 'total_price' => 'required|numeric', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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