<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;
use Illuminate\Validation\Rule;

class ProfessionalServiceRequest extends Request
{
    public function commonRules(): array
    {
        return ['service_id' => 'required|integer|exists:services,service_id', 'created_by' => 'integer'];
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