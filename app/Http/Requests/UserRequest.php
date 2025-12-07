<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class UserRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => '', 'email' => '', 'email_verified_at' => 'date', 'password' => '', 'remember_token' => '', 'full_name' => '', 'cpf' => '', 'phone' => '', 'birth_date' => 'date', 'avatar_url' => '', 'last_login_at' => 'date', 'is_active' => 'boolean', 'force_clear_cache' => 'boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'auth_user_id' => '', 'deleted_by' => 'integer'];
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