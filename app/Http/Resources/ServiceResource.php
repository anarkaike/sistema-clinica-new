<?php

namespace App\Http\Resources;

class ServiceResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->service_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'service_categorie_id' => $this->service_categorie_id,
            'name' => $this->name,
            'description' => $this->description,
            'duration_minutes' => $this->duration_minutes,
            'price' => $this->price,
            'price_promotional' => $this->price_promotional,
            'min_sessions' => $this->min_sessions,
            'max_sessions' => $this->max_sessions,
            'session_frequency_notes' => $this->session_frequency_notes,
            'pre_service_recommendations' => $this->pre_service_recommendations,
            'post_service_recommendations' => $this->post_service_recommendations,
            'is_active' => $this->is_active,
            'is_package_only' => $this->is_package_only,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
