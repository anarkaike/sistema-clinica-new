<?php

namespace App\Http\Requests\Integrations\Evolution\Label;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class LabelHandleRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'labelId' => ['required','string'],
            'action' => ['required','string','in:add,remove'],
        ];
    }

    public function messages(): array
    {
        return [
            'action.in' => 'Action deve ser add ou remove.',
        ];
    }
}

