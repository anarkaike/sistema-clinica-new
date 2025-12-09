<?php

namespace App\Http\Requests\Integrations\Evolution\Message;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SendStatusRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'type' => ['required','string','in:text,image,video,audio'],
            'content' => ['required','string'],
            'caption' => ['nullable','string'],
            'backgroundColor' => ['nullable','regex:/^#?[0-9A-Fa-f]{6}$/'],
            'font' => ['nullable','integer','in:1,2,3,4,5'],
            'allContacts' => ['nullable','boolean'],
            'statusJidList' => ['nullable','array'],
        ];
    }

    public function messages(): array
    {
        return [
            'type.in' => 'O tipo do status deve ser text, image, video ou audio.',
            'content.required' => 'Informe o conteúdo do status.',
            'backgroundColor.regex' => 'A cor de fundo deve estar no formato hexadecimal #RRGGBB.',
            'font.in' => 'A fonte deve ser um valor entre 1 e 5.',
        ];
    }
}

