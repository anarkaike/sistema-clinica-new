<?php

namespace App\Http\Requests\Integrations\Evolution\Chat;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ChatUpdateProfilePictureRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'picture' => ['required','string'],
        ];
    }
}

