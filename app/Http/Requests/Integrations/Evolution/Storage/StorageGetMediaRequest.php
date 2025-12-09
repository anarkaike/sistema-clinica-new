<?php

namespace App\Http\Requests\Integrations\Evolution\Storage;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class StorageGetMediaRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'id' => ['nullable','string'],
            'type' => ['nullable','string'],
            'messageId' => ['nullable','string'],
        ];
    }
}

