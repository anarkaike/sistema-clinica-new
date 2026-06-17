<?php

namespace App\Http\Requests;

use App\Rules\CpfRule;
use App\Rules\PhoneRule;
use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class UserRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'email' => 'required|string|max:255|email',
            'email_verified_at' => 'date',
            'password' => 'nullable|string|max:255|min:8',
            'remember_token' => 'string|max:100',
            'full_name' => 'nullable|string|max:255',
            'cpf' => 'nullable|string|max:14|regex:/^\d{11}$/',
            'phone' => 'nullable|string|max:20|regex:/^\+?\d{10,15}$/',
            'birth_date' => 'nullable|date',
            'avatar_url' => 'nullable|string|max:255',
            'last_login_at' => 'nullable|date',
            'is_active' => 'nullable|boolean',
            'force_clear_cache' => 'nullable|boolean',
            'created_by' => 'nullable|integer',
            'updated_by' => 'nullable|integer',
            'auth_user_id' => 'nullable|uuid',
            'deleted_by' => 'nullable|integer',
            
            // Nested Resources: Work Schedules
            'work_schedules' => 'nullable|array',
            'work_schedules.*.user_work_schedule_id' => 'nullable|integer',
            'work_schedules.*.day_of_week' => 'required|integer|min:0|max:6',
            'work_schedules.*.period_type' => 'required|string|max:20',
            'work_schedules.*.start_time' => 'required|date_format:H:i',
            'work_schedules.*.end_time' => 'required|date_format:H:i|after:work_schedules.*.start_time',
            'work_schedules.*.business_id' => 'nullable|integer',
            'work_schedules.*.business_unit_id' => 'nullable|integer',
        ];
    }

    public function storeRules(): array
    {
        return [
            'password' => ['required', 'string', 'max:255', 'min:8', 'confirmed'],
            'password_confirmation' => ['required', 'string', 'max:255', 'min:8'],
            'cpf' => ['nullable', new CpfRule(), Rule::unique('users', 'cpf')],
            'phone' => ['nullable', new PhoneRule()],
            'auth_user_id' => ['nullable', 'uuid', Rule::unique('users', 'auth_user_id')],
            'email' => ['required', 'string', 'max:255', 'email', Rule::unique('users', 'email')],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    public function updateRules(): array
    {
        return [
            'cpf' => ['nullable', new CpfRule(), Rule::unique('users', 'cpf')->ignore($this->route('user'))],
            'phone' => ['nullable', new PhoneRule()],
            'auth_user_id' => ['nullable', 'uuid', Rule::unique('users', 'auth_user_id')->ignore($this->route('user'))],
            'email' => ['required', 'string', 'max:255', 'email', Rule::unique('users', 'email')->ignore($this->route('user'))],
        ];
    }

    public function messages(): array
    {
        return [
            'cpf.unique' => 'CPF já cadastrado no sistema',
            'phone.unique' => 'Telefone já cadastrado no sistema',
            'email.unique' => 'E-mail já cadastrado no sistema',
            'email.email' => 'E-mail inválido',
            'password.confirmed' => 'Senhas não conferem',
            'password.min' => 'Senha deve ter no mínimo 8 caracteres',
            'auth_user_id.uuid' => 'ID de autenticação deve ser um UUID válido',
        ];
    }
}
