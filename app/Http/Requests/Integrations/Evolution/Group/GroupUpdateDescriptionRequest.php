<?php

namespace App\Http\Requests\Integrations\Evolution\Group;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class GroupUpdateDescriptionRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'groupJid' => ['required','string'],
            'description' => ['required','string'],
        ];
    }
}

