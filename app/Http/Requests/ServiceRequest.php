<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ServiceRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'service_categorie_id' => 'integer', 'name' => '', 'description' => '', 'duration_minutes' => 'integer', 'price' => 'numeric', 'price_promotional' => 'numeric', 'min_sessions' => 'integer', 'max_sessions' => 'integer', 'session_frequency_notes' => '', 'pre_service_recommendations' => '', 'post_service_recommendations' => '', 'is_active' => 'boolean', 'is_package_only' => 'boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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