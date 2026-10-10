<?php

namespace App\Rules;

use Illuminate\Contracts\Validation\Rule;

/**
 * Validação de CPF com algoritmo real
 *
 * Valida a estrutura e checksum de um CPF brasileiro.
 * Aceita CPF com ou sem máscara (000.000.000-00 ou 00000000000).
 */
class CpfRule implements Rule
{
    public function passes($attribute, $value): bool
    {
        // Vazio é sempre válido (use required para obrigatório)
        if (empty($value)) {
            return true;
        }

        // Remove caracteres não-dígitos
        $cpf = preg_replace('/\D/', '', (string) $value);

        // Deve ter 11 dígitos
        if (strlen($cpf) !== 11) {
            return false;
        }

        // Rejeita CPFs onde todos os dígitos são iguais (ex: 111.111.111-11)
        if (preg_match('/^(\d)\1{10}$/', $cpf)) {
            return false;
        }

        // Valida primeiro dígito verificador
        $sum = 0;
        for ($i = 0; $i < 9; $i++) {
            $sum += $cpf[$i] * (10 - $i);
        }
        $remainder = $sum % 11;
        $digit1 = $remainder < 2 ? 0 : 11 - $remainder;

        if ((int) $cpf[9] !== $digit1) {
            return false;
        }

        // Valida segundo dígito verificador
        $sum = 0;
        for ($i = 0; $i < 10; $i++) {
            $sum += $cpf[$i] * (11 - $i);
        }
        $remainder = $sum % 11;
        $digit2 = $remainder < 2 ? 0 : 11 - $remainder;

        if ((int) $cpf[10] !== $digit2) {
            return false;
        }

        return true;
    }

    public function message(): string
    {
        return 'CPF inválido';
    }
}
