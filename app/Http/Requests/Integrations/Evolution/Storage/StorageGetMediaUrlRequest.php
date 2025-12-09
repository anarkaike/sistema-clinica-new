<?php

namespace App\Http\Requests\Integrations\Evolution\Storage;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class StorageGetMediaUrlRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'id' => ['required','string'],
            'type' => ['nullable','string'],
            'messageId' => ['nullable','string'],
        ];
    }

    public function messages(): array
    {
        return [
            'id.required' => 'Informe o identificador (id) do arquivo armazenado no S3.',
        ];
    }
}

