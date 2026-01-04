<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class UserProfessionalRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function commonRules(): array
    {
        return ['user_id' => 'required|integer|exists:users,id', 'bio' => 'string', 'specialization' => 'string|max:255', 'license_number' => 'string|max:50'];
    }

    public function storeRules(): array
    {
        return ['user_id' => 'required|integer|exists:users,id|unique:user_professionals,user_id'];
    }

    public function updateRules(): array
    {
        return ['user_id' => [Rule::unique('user_professionals', 'user_id')->ignore($this->route('user_professional'), 'user_professional_id')]];
    }
}
