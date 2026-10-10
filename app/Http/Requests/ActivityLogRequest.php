<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ActivityLogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'causer_id' => 'sometimes|integer|exists:users,id',
            'subject_type' => 'sometimes|string',
            'start_date' => 'sometimes|date',
            'end_date' => 'sometimes|date|after_or_equal:start_date',
            'search' => 'sometimes|string|max:255',
            'per_page' => 'sometimes|integer|min:1|max:100',
        ];
    }

    public function messages(): array
    {
        return [
            'causer_id.exists' => __('validation.exists', ['attribute' => 'causer ID']),
            'start_date.date' => __('validation.date', ['attribute' => 'start date']),
            'end_date.after_or_equal' => __('validation.after_or_equal', ['attribute' => 'end date', 'date' => 'start date']),
        ];
    }
}
