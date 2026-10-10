<?php

namespace App\Models;

use App\Rules\CpfRule;
use App\Rules\PhoneRule;
use App\Traits\HasValidationRules;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

/**
 * Exemplo de Model com Validation Rules (P5 do roadmap)
 *
 * Demonstra:
 * - Trait HasValidationRules para eliminar duplicação
 * - Single source of truth para validações
 * - Reutilização em Requests, Commands, Jobs
 *
 * NOTA: Este é um exemplo/template. Para usar em produção:
 * 1. Aplique o trait na classe User real
 * 2. Implemente validationRules() e validationMessages()
 * 3. Atualize UserRequest para referenciar User::validationRules()
 */
class UserExample extends Model
{
    use HasValidationRules;

    protected $fillable = [
        'name',
        'email',
        'password',
        'cpf',
        'phone',
        'full_name',
        'is_active',
    ];

    /**
     * Regras de validação (Single Source of Truth)
     *
     * Usadas por:
     * - UserRequest::storeRules() -> User::validationRules()
     * - Artisan commands
     * - Jobs
     * - APIs
     */
    public static function validationRules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users', 'email'),
            ],
            'password' => ['required', 'string', 'min:8', 'max:255', 'confirmed'],
            'password_confirmation' => ['required', 'string', 'min:8', 'max:255'],
            'cpf' => ['nullable', new CpfRule(), Rule::unique('users', 'cpf')],
            'phone' => ['nullable', new PhoneRule()],
            'full_name' => ['nullable', 'string', 'max:255'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    /**
     * Mensagens de validação personalizadas
     */
    public static function validationMessages(): array
    {
        return [
            'name.required' => 'Nome é obrigatório',
            'email.required' => 'E-mail é obrigatório',
            'email.email' => 'E-mail deve ser válido',
            'email.unique' => 'E-mail já cadastrado no sistema',
            'password.required' => 'Senha é obrigatória',
            'password.min' => 'Senha deve ter no mínimo 8 caracteres',
            'password.confirmed' => 'Senhas não conferem',
            'cpf.unique' => 'CPF já cadastrado',
            'phone.unique' => 'Telefone já cadastrado',
        ];
    }
}
