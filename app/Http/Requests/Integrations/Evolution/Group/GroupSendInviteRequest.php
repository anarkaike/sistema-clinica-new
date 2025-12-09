<?php

namespace App\Http\Requests\Integrations\Evolution\Group;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class GroupSendInviteRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'groupJid' => ['required','string'],
            'description' => ['nullable','string'],
            'numbers' => ['required','array','min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'numbers.required' => 'Informe ao menos um número para convite.',
        ];
    }
}

