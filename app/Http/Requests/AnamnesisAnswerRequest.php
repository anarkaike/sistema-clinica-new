<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class AnamnesisAnswerRequest extends Request
{
    public function commonRules(): array
    {
        return ['business_id' => 'required|integer|exists:businesses,business_id', 'user_patient_id' => 'required|integer|exists:user_patients,user_patient_id', 'anamnesis_question_id' => 'required|integer|exists:anamnesis_questions,anamnesis_question_id', 'answer_value' => 'required|string', 'created_by' => 'integer', 'updated_by' => 'integer', 'deleted_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return ['user_patient_id' => 'required|integer|exists:user_patients,user_patient_id|unique:anamnesis_answers,user_patient_id', 'anamnesis_question_id' => 'required|integer|exists:anamnesis_questions,anamnesis_question_id|unique:anamnesis_answers,anamnesis_question_id'];
    }

    public function updateRules(): array
    {
        return ['user_patient_id' => [Rule::unique('anamnesis_answers', 'user_patient_id')->ignore($this->route('id'))], 'anamnesis_question_id' => [Rule::unique('anamnesis_answers', 'anamnesis_question_id')->ignore($this->route('id'))]];
    }
}
