<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendMediaRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'number' => ['required','string'],
            'mediatype' => ['required','string','in:image,video,document'],
            'mimetype' => ['required','string'],
            'caption' => ['nullable','string'],
            'media' => ['required','string'],
            'fileName' => ['required','string'],
            'linkPreview' => ['nullable','boolean'],
            'delay' => ['nullable','integer','min:0'],
            'quoted' => ['nullable','array'],
            'mentionsEveryOne' => ['nullable','boolean'],
            'mentioned' => ['nullable','array'],
            'idempotencyKey' => ['nullable','string'],
        ];
    }

    public function messages(): array
    {
        return [
            'mediatype.in' => 'O mediatype deve ser image, video ou document.',
            'media.required' => 'Informe a mídia (URL ou base64) para envio.',
            'fileName.required' => 'Informe o nome de arquivo para a mídia.',
        ];
    }
}

