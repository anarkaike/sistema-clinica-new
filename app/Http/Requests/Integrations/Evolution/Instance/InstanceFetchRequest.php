<?php

namespace App\Http\Requests\Integrations\Evolution\Instance;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class InstanceFetchRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instanceName' => ['nullable','string'],
            'instanceId' => ['nullable','string'],
        ];
    }
}

