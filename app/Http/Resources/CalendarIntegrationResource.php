<?php

namespace App\Http\Resources;

class CalendarIntegrationResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->calendar_integration_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'user_id' => $this->user_id,
            'integration_type' => $this->integration_type,
            'provider' => $this->provider,
            'access_token' => $this->access_token,
            'refresh_token' => $this->refresh_token,
            'token_expiry' => $this->iso($this->token_expiry),
            'calendar_id' => $this->calendar_id,
            'last_sync_status' => $this->last_sync_status,
            'last_sync_error' => $this->last_sync_error,
            'is_active' => $this->is_active,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
