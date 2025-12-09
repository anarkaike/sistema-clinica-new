<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendLocationRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'name' => ['required','string'],
            'address' => ['required','string'],
            'latitude' => ['required','numeric'],
            'longitude' => ['required','numeric'],
            'delay' => ['nullable','integer','min:0'],
            'quoted' => ['nullable','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'latitude.numeric' => 'Latitude deve ser numérica.',
            'longitude.numeric' => 'Longitude deve ser numérica.',
        ];
    }
}

