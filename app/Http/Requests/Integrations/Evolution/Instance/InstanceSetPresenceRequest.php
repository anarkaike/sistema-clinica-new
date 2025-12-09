<?php

namespace App\Http\Requests\Integrations\Evolution\Instance;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class InstanceSetPresenceRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'presence' => ['required','string','in:available,unavailable'],
        ];
    }

    public function messages(): array
    {
        return [
            'presence.in' => 'Presence deve ser available ou unavailable.',
        ];
    }
}

