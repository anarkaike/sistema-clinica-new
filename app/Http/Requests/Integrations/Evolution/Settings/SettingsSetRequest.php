<?php

namespace App\Http\Requests\Integrations\Evolution\Settings;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SettingsSetRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
            'rejectCall' => ['nullable','boolean'],
            'msgCall' => ['nullable','string'],
            'groupsIgnore' => ['nullable','boolean'],
            'alwaysOnline' => ['nullable','boolean'],
            'readMessages' => ['nullable','boolean'],
            'syncFullHistory' => ['nullable','boolean'],
            'readStatus' => ['nullable','boolean'],
        ];
    }
}

