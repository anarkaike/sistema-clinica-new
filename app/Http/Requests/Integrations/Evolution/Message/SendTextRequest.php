<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use Illuminate\Foundation\Http\FormRequest;

class SendTextRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'instance' => $this->input('instance', config('evolution.default_instance', 'default')),
            'mentioned' => $this->input('mentioned', []),
        ]);
    }

    public function rules(): array
    {
        return [
            'business_id' => ['required', 'integer', 'min:1'],
            'instance' => ['nullable', 'string'],
            'number' => ['required', 'string'],
            'text' => ['required', 'string'],
            'delay' => ['nullable', 'integer', 'min:0'],
            'linkPreview' => ['nullable', 'boolean'],
            'quoted' => ['nullable', 'array'],
            'mentionsEveryOne' => ['nullable', 'boolean'],
            'mentioned' => ['nullable', 'array'],
            'idempotencyKey' => ['nullable', 'string'],
        ];
    }
}
