<?php

namespace App\Http\Requests\Integrations\Evolution\Label;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class LabelFindRequest extends BaseEvolutionRequest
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
            'instance.required' => 'Informe a instância para listar labels.',
        ];
    }
}

