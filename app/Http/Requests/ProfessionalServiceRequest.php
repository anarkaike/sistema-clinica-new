<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ProfessionalServiceRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function commonRules(): array
    {
        return ['service_id' => 'required|integer|exists:services,service_id', 'created_by' => 'integer'];
    }

    public function storeRules(): array
    {
        return [
            'user_id' => 'required|integer|exists:users,id',
            'service_id' => 'required|integer|exists:services,service_id',
        ];
    }

    public function updateRules(): array
    {
        return [];
    }
}
