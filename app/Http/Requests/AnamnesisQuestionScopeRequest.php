<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class AnamnesisQuestionScopeRequest extends Request
{
    public function commonRules(): array
    {
        return ['question_id' => 'required|integer|exists:anamnesis_questions,anamnesis_question_id', 'business_id' => 'required|integer|exists:businesses,business_id', 'business_unit_id' => 'integer|exists:business_units,business_unit_id', 'question_text_custom' => 'string', 'options_custom' => '', 'is_required_custom' => 'boolean', 'display_order' => 'required|integer', 'is_active' => 'required|boolean', 'question_type_custom' => 'string|max:255'];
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