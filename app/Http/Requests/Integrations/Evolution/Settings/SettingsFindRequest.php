<?php

namespace App\Http\Requests\Integrations\Evolution\Settings;

use App\Http\Requests\Integrations\Evolution\BaseEvolutionRequest;

class SettingsFindRequest extends BaseEvolutionRequest
{
    public function rules(): array
    {
        return [
            'business_id' => ['required','integer'],
            'instance' => ['required','string'],
        ];
    }
}

