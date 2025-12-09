<?php

namespace App\Http\Requests\Integrations\Evolution\Proxy;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ProxySetRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'enabled' => ['nullable','boolean'],
            'host' => ['nullable','string'],
            'port' => ['nullable','string'],
            'protocol' => ['nullable','string'],
            'username' => ['nullable','string'],
            'password' => ['nullable','string'],
        ];
    }
}

