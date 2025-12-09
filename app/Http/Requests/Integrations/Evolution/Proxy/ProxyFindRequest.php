<?php

namespace App\Http\Requests\Integrations\Evolution\Proxy;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ProxyFindRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
        ];
    }
}

