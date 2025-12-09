<?php

namespace App\Http\Requests\Integrations\Evolution\Info;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class MetricsRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'username' => ['required','string'],
            'password' => ['required','string'],
        ];
    }

    public function messages(): array
    {
        return [
            'username.required' => 'Informe o usuário para autenticar no endpoint de métricas.',
            'password.required' => 'Informe a senha para autenticar no endpoint de métricas.',
        ];
    }
}

