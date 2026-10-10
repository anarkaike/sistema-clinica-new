<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class ActivityLogForSubjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'subject_type' => 'required|string|max:255',
            'subject_id' => 'required|integer|min:1',
            'per_page' => 'sometimes|integer|min:1|max:100',
            'page' => 'sometimes|integer|min:1',
        ];
    }

    public function messages(): array
    {
        return [
            'subject_type.required' => __('validation.required', ['attribute' => 'subject type']),
            'subject_type.string' => __('validation.string', ['attribute' => 'subject type']),
            'subject_id.required' => __('validation.required', ['attribute' => 'subject ID']),
            'subject_id.integer' => __('validation.integer', ['attribute' => 'subject ID']),
            'subject_id.min' => __('validation.min.numeric', ['attribute' => 'subject ID', 'min' => 1]),
        ];
    }
}
