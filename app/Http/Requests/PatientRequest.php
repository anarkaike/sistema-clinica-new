<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;

class PatientRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'user_id' => 'required|integer|exists:users,id',
            'emergency_contact_name' => 'nullable|string|max:255',
            'emergency_contact_phone' => 'nullable|string|max:20|regex:/^\+?\d{10,15}$/',
            'notes_private' => 'nullable|string',
            'notes_public' => 'nullable|string',
            'origin' => 'nullable|string|max:255',
            'origin_lookup_id' => 'nullable|integer|exists:lookups,lookup_id',
            'address_street' => 'nullable|string|max:255',
            'address_number' => 'nullable|string|max:20',
            'address_complement' => 'nullable|string|max:255',
            'address_neighborhood' => 'nullable|string|max:255',
            'address_city' => 'nullable|string|max:255',
            'address_state' => 'nullable|string|max:2',
            'address_zip_code' => 'nullable|string|max:10',
        ];
    }

    public function storeRules(): array
    {
        return [
            'user_id' => 'required|integer|exists:users,id|unique:user_patients,user_id',
        ];
    }

    public function updateRules(): array
    {
        return [
            'user_id' => [
                'sometimes',
                'integer',
                'exists:users,id',
                Rule::unique('user_patients', 'user_id')->ignore($this->route('patient'), 'user_patient_id'),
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
