<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AnamnesisQuestionRequest extends Request
{
    public function commonRules(): array
    {
        return ['market_vertical_id' => 'integer', 'created_by_business_id' => 'integer', 'created_by_business_unit_id' => 'integer', 'question_text' => '', 'question_type' => '', 'options' => '', 'display_order' => 'integer', 'is_required' => 'boolean', 'is_active' => 'boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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