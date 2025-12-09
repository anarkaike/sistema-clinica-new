<?php

namespace App\Http\Requests\Integrations\Evolution\Chat;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ChatFindMessagesRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'where' => ['nullable','array'],
            'page' => ['nullable','integer','min:1'],
            'offset' => ['nullable','integer','min:1'],
        ];
    }
}

