<?php

namespace App\Http\Resources;

class SystemNotificationResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->notification_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'user_id' => $this->user_id,
            'title' => $this->title,
            'message' => $this->message,
            'type' => $this->type,
            'status_lookup_id' => $this->status_lookup_id,
            'category_lookup_id' => $this->category_lookup_id,
            'subcategory_lookup_id' => $this->subcategory_lookup_id,
            'read_at' => $this->iso($this->read_at),
            'related_entity_type' => $this->related_entity_type,
            'related_entity_id' => $this->related_entity_id,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
