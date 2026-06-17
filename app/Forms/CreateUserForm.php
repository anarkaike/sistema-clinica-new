<?php

namespace App\Forms;

use App\Rules\CpfRule;
use App\Rules\PhoneRule;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

/**
 * Form Object para criar usuário
 *
 * Encapsula validação e transformação de dados de usuário,
 * desacoplado de HTTP. Pode ser reutilizado em controllers,
 * Artisan commands, jobs, ou qualquer contexto que precise criar usuários.
 */
class CreateUserForm
{
    public function __construct(
        public string $name,
        public string $email,
        public string $password,
        public ?string $cpf = null,
        public ?string $phone = null,
        public ?string $full_name = null,
        public ?string $birth_date = null,
        public bool $is_active = true,
    ) {
    }

    /**
     * Valida os dados e retorna instância do Form Object
     */
    public static function validate(array $data): self
    {
        $validated = validator($data, self::rules(), self::messages())->validate();

        return new self(
            name: $validated['name'],
            email: $validated['email'],
            password: $validated['password'],
            cpf: $validated['cpf'] ?? null,
            phone: $validated['phone'] ?? null,
            full_name: $validated['full_name'] ?? null,
            birth_date: $validated['birth_date'] ?? null,
            is_active: $validated['is_active'] ?? true,
        );
    }

    /**
     * Cria Form Object a partir de FormRequest
     */
    public static function fromRequest(\App\Http\Requests\UserRequest $request): self
    {
        return self::validate($request->all());
    }

    /**
     * Regras de validação
     */
    private static function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'string', 'min:8', 'max:255', 'confirmed'],
            'password_confirmation' => ['required', 'string', 'min:8', 'max:255'],
            'cpf' => ['nullable', new CpfRule(), Rule::unique('users', 'cpf')],
            'phone' => ['nullable', new PhoneRule()],
            'full_name' => ['nullable', 'string', 'max:255'],
            'birth_date' => ['nullable', 'date'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    /**
     * Mensagens de validação personalizadas
     */
    private static function messages(): array
    {
        return [
            'name.required' => 'Nome é obrigatório',
            'email.required' => 'E-mail é obrigatório',
            'email.email' => 'E-mail deve ser válido',
            'email.unique' => 'E-mail já cadastrado',
            'password.required' => 'Senha é obrigatória',
            'password.min' => 'Senha deve ter no mínimo 8 caracteres',
            'password.confirmed' => 'Senhas não conferem',
            'birth_date.date' => 'Data de nascimento deve ser válida',
            'is_active.boolean' => 'Status deve ser booleano',
        ];
    }

    /**
     * Converte para array para persistência
     */
    public function toArray(): array
    {
        return [
            'name' => $this->name,
            'email' => $this->email,
            'password' => bcrypt($this->password),
            'cpf' => $this->cpf,
            'phone' => $this->phone,
            'full_name' => $this->full_name,
            'birth_date' => $this->birth_date,
            'is_active' => $this->is_active,
        ];
    }
}
