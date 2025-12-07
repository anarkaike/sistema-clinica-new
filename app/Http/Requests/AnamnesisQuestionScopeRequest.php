<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AnamnesisQuestionScopeRequest extends Request
{
    public function commonRules(): array
    {
        return ['question_id' => 'integer', 'business_id' => 'integer', 'business_unit_id' => 'integer', 'question_text_custom' => '', 'options_custom' => '', 'is_required_custom' => 'boolean', 'display_order' => 'integer', 'is_active' => 'boolean', 'question_type_custom' => ''];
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