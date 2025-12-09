<?php

namespace App\Http\Requests\Integrations\Evolution\Group;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class GroupUpdateParticipantRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'groupJid' => ['required','string'],
            'action' => ['required','string','in:add,remove,promote,demote'],
            'participants' => ['required','array','min:1'],
        ];
    }
}

