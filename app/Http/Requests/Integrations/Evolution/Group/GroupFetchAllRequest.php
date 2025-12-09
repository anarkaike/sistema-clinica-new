<?php

namespace App\Http\Requests\Integrations\Evolution\Group;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class GroupFetchAllRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'getParticipants' => ['nullable','boolean'],
        ];
    }
}

