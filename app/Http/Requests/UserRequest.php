<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class UserRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'name'                  => 'required|string|max:255', 
            'email'                 => 'required|string|max:255|email', 
            'email_verified_at'     => 'date', 
            'password'              => 'required|string|max:255', 
            'remember_token'        => 'string|max:100', 
            'full_name'             => 'string|max:255', 
            'cpf'                   => 'string|max:14|regex:/^\d{11}$/', 
            'phone'                 => 'string|max:20|regex:/^\+?\d{10,15}$/', 
            'birth_date'            => 'date', 
            'avatar_url'            => 'string|max:255', 
            'last_login_at'         => 'date', 
            'is_active'             => 'required|boolean', 
            'force_clear_cache'     => 'required|boolean', 
            'created_by'            => 'integer', 
            'updated_by'            => 'integer', 
            'auth_user_id'          => 'nullable|uuid', 
            'deleted_by'            => 'integer'
        ];
    }

    public function storeRules(): array
    {
        return [
            'cpf'                   => 'string|max:14|regex:/^\d{11}$/|unique:users,cpf', 
            'auth_user_id'          => 'nullable|uuid|unique:users,auth_user_id', 
            'email'                 => 'required|string|max:255|email|unique:users,email'
        ];
    }

    public function updateRules(): array
    {
        return [
            'cpf'                   => [Rule::unique('users', 'cpf')->ignore($this->route('user'))], 
            'auth_user_id'          => ['nullable', 'uuid', Rule::unique('users', 'auth_user_id')->ignore($this->route('user'))], 
            'email'                 => [Rule::unique('users', 'email')->ignore($this->route('user'))]   
        ];
    }
}
