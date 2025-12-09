<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendAudioRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'audio' => ['required','string'],
            'delay' => ['nullable','integer','min:0'],
            'quoted' => ['nullable','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'audio.required' => 'Informe o áudio (URL ou base64) para envio.',
        ];
    }
}

