<?php

namespace App\Http\Requests\Integrations\Evolution\Instance;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class InstanceConnectRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['nullable','string'],
        ];
    }
}

