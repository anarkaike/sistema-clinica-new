<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendListRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'title' => ['required','string'],
            'description' => ['nullable','string'],
            'buttonText' => ['required','string'],
            'footerText' => ['nullable','string'],
            'sections' => ['required','array','min:1'],
            'delay' => ['nullable','integer','min:0'],
            'quoted' => ['nullable','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'sections.required' => 'Liste ao menos uma seção com itens para a lista.',
        ];
    }
}

