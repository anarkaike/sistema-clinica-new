<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class UserProfessionalRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_id' => 'integer', 'bio' => '', 'specialization' => '', 'license_number' => ''];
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