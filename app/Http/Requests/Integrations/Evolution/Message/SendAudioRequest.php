<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use Illuminate\Foundation\Http\FormRequest;

class SendAudioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'instance' => $this->input('instance', config('evolution.default_instance', 'default')),
        ]);
    }

    public function rules(): array
    {
        return [
            'business_id' => ['required', 'integer', 'min:1'],
            'instance' => ['nullable', 'string'],
            'number' => ['required', 'string'],
            'audio' => ['required', 'string'],
            'delay' => ['nullable', 'integer', 'min:0'],
            'encoding' => ['nullable', 'boolean'],
            'idempotencyKey' => ['nullable', 'string'],
        ];
    }
}
