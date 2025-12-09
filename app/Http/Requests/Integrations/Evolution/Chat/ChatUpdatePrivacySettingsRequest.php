<?php

namespace App\Http\Requests\Integrations\Evolution\Chat;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class ChatUpdatePrivacySettingsRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'readreceipts' => ['nullable','string','in:all,none'],
            'profile' => ['nullable','string','in:all,contacts,contact_blacklist,none'],
            'status' => ['nullable','string','in:all,contacts,contact_blacklist,none'],
            'online' => ['nullable','string','in:all,match_last_seen'],
            'last' => ['nullable','string','in:all,contacts,contact_blacklist,none'],
            'groupadd' => ['nullable','string','in:all,contacts,contact_blacklist'],
        ];
    }
}

