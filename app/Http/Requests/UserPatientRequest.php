<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class UserPatientRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function commonRules(): array
    {
        return ['user_id' => 'required|integer|exists:users,id', 'emergency_contact_name' => 'string|max:255', 'emergency_contact_phone' => 'string|max:20|regex:/^\+?\d{10,15}$/', 'notes_private' => 'string', 'notes_public' => 'string', 'origin' => 'string|max:255', 'address_street' => 'string|max:255', 'address_number' => 'string|max:20', 'address_complement' => 'string|max:255', 'address_neighborhood' => 'string|max:255', 'address_city' => 'string|max:255', 'address_state' => 'string|max:2', 'address_zip_code' => 'string|max:10'];
    }

    public function storeRules(): array
    {
        return ['user_id' => 'required|integer|exists:users,id|unique:user_patients,user_id'];
    }

    public function updateRules(): array
    {
        return [
            'user_id' => [
                'required',
                'integer',
                'exists:users,id',
                Rule::unique('user_patients', 'user_id')->ignore($this->route('user_patient'), 'user_patient_id'),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'emergency_contact_phone.regex' => 'Telefone de emergência inválido. Use formato com 10-15 dígitos',
            'user_id.unique' => 'Este usuário já está registrado como paciente',
            'address_state.max' => 'Estado deve ter no máximo 2 caracteres',
            'address_zip_code.max' => 'CEP deve ter no máximo 10 caracteres',
        ];
    }
}
