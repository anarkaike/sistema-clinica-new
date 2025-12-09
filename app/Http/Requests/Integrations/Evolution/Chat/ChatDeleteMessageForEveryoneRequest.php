<?php

namespace App\Http\Requests\Integrations\Evolution\Chat;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ChatDeleteMessageForEveryoneRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'id' => ['required','string'],
            'remoteJid' => ['required','string'],
            'fromMe' => ['required','boolean'],
            'participant' => ['nullable','string'],
        ];
    }
}

