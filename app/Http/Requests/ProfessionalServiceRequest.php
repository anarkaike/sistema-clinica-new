<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ProfessionalServiceRequest extends Request
{
    public function commonRules(): array
    {
        return ['service_id' => 'integer', 'created_by' => 'integer'];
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