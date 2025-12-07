<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AnamnesisAnswerRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'integer', 'user_patient_id' => 'integer', 'anamnesis_question_id' => 'integer', 'answer_value' => '', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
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