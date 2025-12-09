<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendButtonsRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'title' => ['required','string'],
            'description' => ['required','string'],
            'footer' => ['nullable','string'],
            'buttons' => ['required','array','min:1'],
            'delay' => ['nullable','integer','min:0'],
            'quoted' => ['nullable','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'buttons.required' => 'Inclua pelo menos um botão na mensagem.',
        ];
    }
}

