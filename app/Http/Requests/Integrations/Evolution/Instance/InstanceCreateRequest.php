<?php

namespace App\Http\Requests\Integrations\Evolution\Instance;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class InstanceCreateRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instanceName' => ['required','string'],
            'integration' => ['nullable','string','in:WHATSAPP-BAILEYS,WHATSAPP-BUSINESS,EVOLUTION'],
            'qrcode' => ['nullable','boolean'],
            'token' => ['nullable','string'],
            'number' => ['nullable','string'],
            'settings' => ['nullable','array'],
            'proxy' => ['nullable','array'],
            'webhook' => ['nullable','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'instanceName.required' => 'Informe o nome da instância (instanceName).',
            'integration.in' => 'Integration deve ser WHATSAPP-BAILEYS, WHATSAPP-BUSINESS ou EVOLUTION.',
        ];
    }
}

