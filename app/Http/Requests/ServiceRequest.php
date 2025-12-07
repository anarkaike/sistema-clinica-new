<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class ServiceRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'integer|exists:business_units,business_unit_id', 'service_categorie_id' => 'integer|exists:service_categories,service_categorie_id', 'name' => 'required|string|max:255', 'description' => 'string', 'duration_minutes' => 'required|integer', 'price' => 'required|numeric', 'price_promotional' => 'numeric', 'min_sessions' => 'required|integer', 'max_sessions' => 'required|integer', 'session_frequency_notes' => 'string|max:255', 'pre_service_recommendations' => 'string', 'post_service_recommendations' => 'string', 'is_active' => 'required|boolean', 'is_package_only' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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