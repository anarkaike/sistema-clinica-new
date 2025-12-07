<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class CalendarIntegrationRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'required|integer|exists:business_units,business_unit_id', 'user_id' => 'integer|exists:users,id', 'integration_type' => 'required|string|max:255', 'provider' => 'required|string|max:255', 'access_token' => 'required|string', 'refresh_token' => 'required|string', 'token_expiry' => 'required|date', 'calendar_id' => 'required|string|max:255', 'last_sync_status' => 'string|max:255', 'last_sync_error' => 'string', 'is_active' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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