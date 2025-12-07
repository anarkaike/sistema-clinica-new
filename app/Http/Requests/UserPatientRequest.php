<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class UserPatientRequest extends Request
{
    public function commonRules(): array
    {
        return ['user_id' => 'integer', 'emergency_contact_name' => '', 'emergency_contact_phone' => '', 'notes_private' => '', 'notes_public' => '', 'origin' => '', 'address_street' => '', 'address_number' => '', 'address_complement' => '', 'address_neighborhood' => '', 'address_city' => '', 'address_state' => '', 'address_zip_code' => ''];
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