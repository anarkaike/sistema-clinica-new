<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

abstract class BaseSyncRequest extends FormRequest
{
    protected bool $requireBusinessExists = true;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $businessRules = ['required', 'integer'];
        if ($this->requireBusinessExists) {
            $businessRules[] = 'exists:businesses,business_id';
        }

        return [
            'business_id' => $businessRules,
            'updated_since' => ['nullable', 'date'],
            'exclude_ids' => ['nullable', 'array'],
            'exclude_ids.*' => ['nullable', 'integer'],
        ];
    }
}
