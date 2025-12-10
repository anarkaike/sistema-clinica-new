<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class ServiceRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'integer|exists:business_units,business_unit_id', 'service_categorie_id' => 'integer|exists:service_categories,service_categorie_id', 'name' => 'required|string|max:255', 'description' => 'nullable|string', 'duration_minutes' => 'required|integer', 'price' => 'required|numeric', 'price_promotional' => 'numeric', 'min_sessions' => 'required|integer', 'max_sessions' => 'required|integer', 'session_frequency_notes' => 'nullable|string|max:255', 'pre_service_recommendations' => 'nullable|string', 'post_service_recommendations' => 'nullable|string', 'is_active' => 'required|boolean', 'is_package_only' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [
            'business_id' => 'sometimes|integer|exists:businesses,business_id',
            'business_unit_id' => 'sometimes|integer|exists:business_units,business_unit_id',
            'service_categorie_id' => 'sometimes|integer|exists:service_categories,service_categorie_id',
            'name' => 'sometimes|string|max:255',
            'description' => 'sometimes|nullable|string',
            'duration_minutes' => 'sometimes|integer',
            'price' => 'sometimes|numeric',
            'price_promotional' => 'sometimes|numeric',
            'min_sessions' => 'sometimes|integer',
            'max_sessions' => 'sometimes|integer',
            'session_frequency_notes' => 'sometimes|nullable|string|max:255',
            'pre_service_recommendations' => 'sometimes|nullable|string',
            'post_service_recommendations' => 'sometimes|nullable|string',
            'is_active' => 'sometimes|boolean',
            'is_package_only' => 'sometimes|boolean',
            'created_by' => 'sometimes|integer',
            'updated_by' => 'sometimes|integer',
            'deleted_by' => 'sometimes|integer',
        ];
    }
}
