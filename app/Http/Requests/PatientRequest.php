<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;

class PatientRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'user_id' => 'required|integer|exists:users,id',
            'emergency_contact_name' => 'string|max:255',
            'emergency_contact_phone' => 'string|max:20',
            'origin' => 'string|max:100',
        ];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [];
    }
}
