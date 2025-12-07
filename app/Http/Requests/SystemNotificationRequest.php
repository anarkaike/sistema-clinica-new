<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class SystemNotificationRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'integer|exists:business_units,business_unit_id', 'user_id' => 'required|integer|exists:users,id', 'title' => 'required|string|max:255', 'message' => 'required|string', 'type' => 'required|string|max:255', 'status' => 'required|string|max:255', 'category_lookup_id' => 'integer|exists:lookups,lookup_id', 'subcategory_lookup_id' => 'integer|exists:lookups,lookup_id', 'read_at' => 'date', 'related_entity_type' => 'string|max:255', 'related_entity_id' => 'integer'];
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