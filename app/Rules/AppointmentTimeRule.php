<?php

namespace App\Rules;

use Illuminate\Contracts\Validation\Rule;

/**
 * Validação de horário de agendamento
 *
 * Valida que o horário de agendamento está dentro do horário comercial
 * e respeita a granularidade permitida (múltiplos de 15 minutos).
 *
 * Uso: ['time' => new AppointmentTimeRule('08:00', '18:00', 15)]
 */
class AppointmentTimeRule implements Rule
{
    private string $startTime;
    private string $endTime;
    private int $granularity; // minutos

    public function __construct(string $startTime = '08:00', string $endTime = '18:00', int $granularity = 15)
    {
        $this->startTime = $startTime;
        $this->endTime = $endTime;
        $this->granularity = $granularity;
    }

    public function passes($attribute, $value): bool
    {
        if (empty($value)) {
            return true;
        }

        // Valida formato HH:MM
        if (!preg_match('/^\d{2}:\d{2}$/', $value)) {
            return false;
        }

        // Valida horários válidos
        $time = \DateTime::createFromFormat('H:i', $value);
        if (!$time) {
            return false;
        }

        $start = \DateTime::createFromFormat('H:i', $this->startTime);
        $end = \DateTime::createFromFormat('H:i', $this->endTime);

        // Verifica se está dentro do horário comercial
        if ($time < $start || $time > $end) {
            return false;
        }

        // Verifica granularidade (múltiplos de X minutos)
        $minutes = (int) $time->format('i');
        if ($minutes % $this->granularity !== 0) {
            return false;
        }

        return true;
    }

    public function message(): string
    {
        return "Horário deve estar entre {$this->startTime} e {$this->endTime}, em intervalos de {$this->granularity} minutos";
    }
}
