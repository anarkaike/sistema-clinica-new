<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class CalendarIntegrationRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'user_id' => 'integer', 'integration_type' => '', 'provider' => '', 'access_token' => '', 'refresh_token' => '', 'token_expiry' => 'date', 'calendar_id' => '', 'last_sync_status' => '', 'last_sync_error' => '', 'is_active' => 'boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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