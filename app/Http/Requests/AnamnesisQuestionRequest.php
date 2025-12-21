<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AnamnesisQuestionRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'market_vertical_id' => 'nullable|integer|exists:market_verticals,market_vertical_id',
            'created_by_business_id' => 'nullable|integer|exists:businesses,business_id',
            'created_by_business_unit_id' => 'nullable|integer|exists:business_units,business_unit_id',
            'question_text' => 'required|string',
            'question_type' => 'required|string|max:50|in:text,textarea,yes_no,single_select,multiple_select',
            'options' => 'nullable|array',
            'display_order' => 'required|integer|min:0',
            'is_required' => 'required|boolean',
            'is_active' => 'required|boolean',
            'created_by' => 'nullable|integer',
            'updated_by' => 'nullable|integer',
            'deleted_by' => 'nullable|integer',
        ];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [
            'market_vertical_id' => 'sometimes|nullable|integer|exists:market_verticals,market_vertical_id',
            'created_by_business_id' => 'sometimes|nullable|integer|exists:businesses,business_id',
            'created_by_business_unit_id' => 'sometimes|nullable|integer|exists:business_units,business_unit_id',
            'question_text' => 'sometimes|string',
            'question_type' => 'sometimes|string|max:50|in:text,textarea,yes_no,single_select,multiple_select',
            'options' => 'sometimes|nullable|array',
            'display_order' => 'sometimes|integer|min:0',
            'is_required' => 'sometimes|boolean',
            'is_active' => 'sometimes|boolean',
            'created_by' => 'sometimes|nullable|integer',
            'updated_by' => 'sometimes|nullable|integer',
            'deleted_by' => 'sometimes|nullable|integer',
        ];
    }
}
