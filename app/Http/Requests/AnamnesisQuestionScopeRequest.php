<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AnamnesisQuestionScopeRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'question_id' => 'required|integer|exists:anamnesis_questions,anamnesis_question_id',
            'business_id' => 'required|integer|exists:businesses,business_id',
            'business_unit_id' => 'nullable|integer|exists:business_units,business_unit_id',
            'question_text_custom' => 'nullable|string',
            'question_type_custom' => 'nullable|string|max:50|in:text,textarea,yes_no,single_select,multiple_select',
            'options_custom' => 'nullable|array',
            'is_required_custom' => 'nullable|boolean',
            'display_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
        ];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [
            'question_id' => 'sometimes|integer|exists:anamnesis_questions,anamnesis_question_id',
            'business_id' => 'sometimes|integer|exists:businesses,business_id',
            'business_unit_id' => 'sometimes|nullable|integer|exists:business_units,business_unit_id',
            'question_text_custom' => 'sometimes|nullable|string',
            'question_type_custom' => 'sometimes|nullable|string|max:50|in:text,textarea,yes_no,single_select,multiple_select',
            'options_custom' => 'sometimes|nullable|array',
            'is_required_custom' => 'sometimes|nullable|boolean',
            'display_order' => 'sometimes|integer|min:0',
            'is_active' => 'sometimes|boolean',
        ];
    }

    public function allowedIncludes(): array
    {
        return [
            'question',
            'business',
            'businessUnit',
        ];
    }

    public function alwaysIncludes(): array
    {
        return $this->allowedIncludes();
    }
}
