<?php

namespace App\Traits;

use Illuminate\Validation\Rule;

/**
 * Trait para validações no Model
 *
 * Permite que Models definam suas próprias regras de validação,
 * evitando duplicação entre Model e Request.
 *
 * Uso em Model:
 *   class User extends Model {
 *       use HasValidationRules;
 *       public static function validationRules(): array { ... }
 *   }
 *
 * Uso em Request:
 *   public function storeRules(): array {
 *       return User::validationRules();
 *   }
 */
trait HasValidationRules
{
    /**
     * Retorna regras de validação para store (criação)
     *
     * Override em subclasses:
     *   public static function validationRules(): array {
     *       return [
     *           'email' => ['required', 'email', Rule::unique('users')],
     *           'cpf' => ['nullable', new CpfRule()],
     *       ];
     *   }
     */
    public static function validationRules(): array
    {
        return [];
    }

    /**
     * Retorna regras de validação para update (atualização)
     *
     * Default: remove constraints de unique que são específicas de update
     * Override se precisar de lógica customizada.
     */
    public static function validationRulesForUpdate(?Model $model = null): array
    {
        $rules = static::validationRules();

        // Se modelo fornecido, atualiza rules de unique para ignorar o modelo
        if ($model) {
            foreach ($rules as $field => $fieldRules) {
                if (is_array($fieldRules)) {
                    $rules[$field] = array_map(function ($rule) use ($model) {
                        if ($rule instanceof Rule && in_array('unique', class_implements($rule))) {
                            return $rule->ignore($model);
                        }
                        return $rule;
                    }, $fieldRules);
                }
            }
        }

        return $rules;
    }

    /**
     * Retorna mensagens de validação customizadas
     *
     * Override em subclasses:
     *   public static function validationMessages(): array {
     *       return [
     *           'email.unique' => 'E-mail já cadastrado',
     *           'cpf.required' => 'CPF é obrigatório',
     *       ];
     *   }
     */
    public static function validationMessages(): array
    {
        return [];
    }
}
