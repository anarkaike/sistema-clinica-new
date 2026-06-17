<?php

namespace App\Http\Requests;

use App\Rules\AppointmentTimeRule;
use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

/**
 * Exemplo de Request com custom rules para domínio (Agendamentos)
 *
 * Demonstra:
 * - AppointmentTimeRule (validação de horário comercial)
 * - Validação em múltiplos estágios
 * - Separação entre validações básicas e de negócio
 *
 * NOTA: Este é um exemplo/template. Para usar em produção, crie AppointmentRequest
 * baseado nesta estrutura ajustada para seu domínio específico.
 */
class AppointmentExampleRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'professional_id' => 'required|integer',
            'patient_id' => 'required|integer',
            'appointment_date' => 'required|date|after_or_equal:today',
            'appointment_time' => 'required|date_format:H:i',
            'duration_minutes' => 'nullable|integer|min:15|max:240',
            'status' => 'nullable|string|max:20',
            'notes' => 'nullable|string|max:1000',
        ];
    }

    public function storeRules(): array
    {
        return [
            'professional_id' => ['required', 'integer', Rule::exists('users', 'id')],
            'patient_id' => ['required', 'integer', Rule::exists('users', 'id')],
            'appointment_date' => ['required', 'date', 'after_or_equal:today'],
            'appointment_time' => ['required', new AppointmentTimeRule('08:00', '18:00', 15)],
            'duration_minutes' => ['nullable', 'integer', 'min:15', 'max:240'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }

    public function updateRules(): array
    {
        return [
            'professional_id' => ['sometimes', 'integer', Rule::exists('users', 'id')],
            'patient_id' => ['sometimes', 'integer', Rule::exists('users', 'id')],
            'appointment_date' => ['sometimes', 'date', 'after_or_equal:today'],
            'appointment_time' => ['sometimes', new AppointmentTimeRule('08:00', '18:00', 15)],
            'duration_minutes' => ['nullable', 'integer', 'min:15', 'max:240'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }

    public function messages(): array
    {
        return [
            'professional_id.required' => 'Profissional é obrigatório',
            'professional_id.exists' => 'Profissional não encontrado',
            'patient_id.required' => 'Paciente é obrigatório',
            'patient_id.exists' => 'Paciente não encontrado',
            'appointment_date.required' => 'Data do agendamento é obrigatória',
            'appointment_date.after_or_equal' => 'Data deve ser hoje ou futura',
            'duration_minutes.min' => 'Duração mínima é 15 minutos',
            'duration_minutes.max' => 'Duração máxima é 240 minutos',
        ];
    }

    /**
     * Validações de negócio após validações básicas
     * Exemplo de "Staged Validation" (P3 roadmap)
     */
    public function afterValidation(): void
    {
        $validator = $this->validator;

        if ($validator->fails()) {
            return;
        }

        // Aqui você teria validações de negócio
        // Ex: verificar conflito de agendamento
        // Ex: verificar se profissional está disponível naquele dia
        // Ex: verificar se há credenciais de acesso do profissional ao paciente
    }
}
