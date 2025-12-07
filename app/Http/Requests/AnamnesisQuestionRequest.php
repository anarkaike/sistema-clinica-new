<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class AnamnesisQuestionRequest extends Request
{
    public function commonRules(): array
    {
        return ['market_vertical_id' => 'integer|exists:market_verticals,market_vertical_id', 'created_by_business_id' => 'integer|exists:businesses,business_id', 'created_by_business_unit_id' => 'integer|exists:business_units,business_unit_id', 'question_text' => 'required|string', 'question_type' => 'required|string|max:50', 'options' => '', 'display_order' => 'required|integer', 'is_required' => 'required|boolean', 'is_active' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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