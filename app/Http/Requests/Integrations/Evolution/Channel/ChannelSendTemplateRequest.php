<?php

namespace App\Http\Requests\Integrations\Evolution\Channel;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ChannelSendTemplateRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'name' => ['required','string'],
            'language' => ['required','string'],
            'components' => ['required','array','min:1'],
            'webhookUrl' => ['nullable','string'],
        ];
    }

    public function messages(): array
    {
        return [
            'components.required' => 'Informe os componentes do template (corpo, botões, variáveis).',
        ];
    }
}

