<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ServicePackageItemRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function commonRules(): array
    {
        return [
            'service_package_id' => 'required|integer|exists:service_packages,service_package_id',
            'service_id' => 'required|integer|exists:services,service_id',
            'quantity' => 'required|integer|min:1',
            'unit_price' => 'required|numeric|min:0',
            'discount_amount' => 'nullable|numeric|min:0|lte:total_price',
            'total_price' => 'required|numeric|min:0',
            'created_by' => 'nullable|integer',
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
