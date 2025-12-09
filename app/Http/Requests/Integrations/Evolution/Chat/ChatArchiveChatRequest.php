<?php

namespace App\Http\Requests\Integrations\Evolution\Chat;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ChatArchiveChatRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'lastMessage' => ['required','array'],
            'chat' => ['required','string'],
            'archive' => ['required','boolean'],
        ];
    }
}

