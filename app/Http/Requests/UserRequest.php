<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class UserRequest extends Request
{
    public function commonRules(): array
    {
        return ['name' => 'required|string|max:255', 'email' => 'required|string|max:255|email', 'email_verified_at' => 'date|email', 'password' => 'required|string|max:255', 'remember_token' => 'string|max:100', 'full_name' => 'string|max:255', 'cpf' => 'string|max:14', 'phone' => 'string|max:20', 'birth_date' => 'date', 'avatar_url' => 'string|max:255', 'last_login_at' => 'date', 'is_active' => 'required|boolean', 'force_clear_cache' => 'required|boolean', 'created_by' => 'integer', 'updated_by' => 'integer', 'auth_user_id' => '', 'deleted_by' => 'integer'];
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