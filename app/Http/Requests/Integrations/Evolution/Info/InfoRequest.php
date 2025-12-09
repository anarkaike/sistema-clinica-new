<?php

namespace App\Http\Requests\Integrations\Evolution\Info;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class InfoRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
        ];
    }

    public function messages(): array
    {
        return [
            'business_id.required' => 'Informe o business_id para identificar o tenant.',
        ];
    }
}

