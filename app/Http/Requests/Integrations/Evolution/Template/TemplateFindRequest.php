<?php

namespace App\Http\Requests\Integrations\Evolution\Template;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class TemplateFindRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
        ];
    }

    public function messages(): array
    {
        return [
            'instance.required' => 'Informe a instância Evolution (instance) para listar templates.',
        ];
    }
}

