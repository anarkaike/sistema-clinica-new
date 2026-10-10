<?php

namespace App\Rules;

use Illuminate\Contracts\Validation\Rule;

/**
 * Validação de telefone brasileiro com múltiplos formatos
 *
 * Valida números de telefone com 10-15 dígitos, aceita vários formatos:
 * - (11) 98765-4321
 * - 11 98765-4321
 * - 11987654321
 * - +55 11 98765-4321
 * - +5511987654321
 */
class PhoneRule implements Rule
{
    public function passes($attribute, $value): bool
    {
        if (empty($value)) {
            return true;
        }

        $phone = (string) $value;

        // Remove caracteres especiais e espaços
        $digits = preg_replace('/\D/', '', $phone);

        // Se começa com +55, remove o prefixo do país
        if (str_starts_with($digits, '55')) {
            $digits = substr($digits, 2);
        }

        // Deve ter 10-11 dígitos (incluindo DDD)
        if (strlen($digits) < 10 || strlen($digits) > 11) {
            return false;
        }

        // Valida DDD (primeiro e segundo dígitos devem estar entre 11-99)
        $ddd = (int) substr($digits, 0, 2);
        if ($ddd < 11 || $ddd > 99) {
            return false;
        }

        // Rejeita números com todos os dígitos iguais
        if (preg_match('/^(\d)\1{9,10}$/', $digits)) {
            return false;
        }

        // Celular (11 dígitos): após DDD (2 dígitos), deve vir 9
        // Exemplo: 11 9 8765-4321 -> índice 2 deve ser 9
        if (strlen($digits) === 11) {
            $firstDigitAfterDdd = (int) $digits[2];
            if ($firstDigitAfterDdd !== 9) {
                return false;
            }
        }

        return true;
    }

    public function message(): string
    {
        return 'Telefone inválido. Use um formato válido (10-11 dígitos com DDD)';
    }
}
