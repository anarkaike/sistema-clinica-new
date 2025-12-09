<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendReactionRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'key' => ['required','array'],
            'reaction' => ['required','string'],
        ];
    }

    public function messages(): array
    {
        return [
            'key.required' => 'Informe a chave (key) da mensagem a ser reagida.',
            'reaction.required' => 'Informe o conteúdo da reação (ex.: 👍).',
        ];
    }
}

