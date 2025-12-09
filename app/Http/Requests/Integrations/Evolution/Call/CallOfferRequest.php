<?php

namespace App\Http\Requests\Integrations\Evolution\Call;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class CallOfferRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'isVideo' => ['nullable','boolean'],
            'callDuration' => ['nullable','integer','min:1'],
        ];
    }
}

