<?php

namespace App\Http\Requests\Integrations\Evolution\Chat;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ChatSendPresenceRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'delay' => ['nullable','integer','min:0'],
            'presence' => ['required','string'],
        ];
    }
}

