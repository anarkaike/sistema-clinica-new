<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class SystemNotificationRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'business_unit_id' => 'integer', 'user_id' => 'integer', 'title' => '', 'message' => '', 'type' => '', 'status' => '', 'category_lookup_id' => 'integer', 'subcategory_lookup_id' => 'integer', 'read_at' => 'date', 'related_entity_type' => '', 'related_entity_id' => 'integer'];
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