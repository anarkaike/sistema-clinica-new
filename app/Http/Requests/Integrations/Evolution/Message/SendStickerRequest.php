<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendStickerRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'sticker' => ['required','string'],
            'delay' => ['nullable','integer','min:0'],
            'quoted' => ['nullable','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'sticker.required' => 'Informe o sticker (URL ou base64).',
        ];
    }
}

