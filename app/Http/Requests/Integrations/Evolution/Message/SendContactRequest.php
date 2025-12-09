<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendContactRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'contact' => ['required','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'contact.required' => 'Envie pelo menos um contato para compartilhar.',
        ];
    }
}

