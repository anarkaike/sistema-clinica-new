<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendTextRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'text' => ['required','string'],
            'linkPreview' => ['nullable','boolean'],
            'delay' => ['nullable','integer','min:0'],
            'quoted' => ['nullable','array'],
            'mentionsEveryOne' => ['nullable','boolean'],
            'mentioned' => ['nullable','array'],
            'idempotencyKey' => ['nullable','string'],
        ];
    }

    public function messages(): array
    {
        return [
            'business_id.required' => 'Informe o business_id para identificar o tenant.',
            'instance.required' => 'Informe a instância Evolution (instance).',
            'number.required' => 'Informe o número/JID do destinatário.',
            'text.required' => 'Informe o texto da mensagem.',
            'delay.integer' => 'O delay deve ser um número inteiro em milissegundos.',
        ];
    }
}

