---
title: Form Requests - Melhorias Futuras (P3)
subtitle: Geração automática, Form Objects, e padrões avançados
description: Análise de melhorias de longo prazo para validação de Requests.
author: Sistema Clínica Team
status: proposed
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](./README.md) > Requests - Future Enhancements

# 🔮 Form Requests - Melhorias Futuras

![Status](https://img.shields.io/badge/Status-Proposed-blue)

**Recomendações de longo prazo para evolução do sistema de validação.**

> 📅 **Última Atualização**: 2025-06-17 | 👤 **Autor**: Sistema Clínica Team

---

## 📑 Índice

1. [Geração Automática de Validações](#-1-geração-automática-de-validações)
2. [Form Objects (DDD Pattern)](#-2-form-objects-ddd-pattern)
3. [Custom Validation Rules](#-3-custom-validation-rules)
4. [Validação em Multiple Stages](#-4-validação-em-multiple-stages)
5. [Roadmap](#-roadmap)

---

## 🤖 1. Geração Automática de Validações

### Problema Atual

Hoje validações são **sempre manuais**:
- Duplicação entre Model e Request
- Inconsistência se não sincronizados
- Overhead de manutenção

```php
// app/Models/User.php
protected $casts = [
    'email' => 'string',
    'cpf' => 'string',
];

// app/Http/Requests/UserRequest.php
public function commonRules(): array
{
    return [
        'email' => 'required|email|string|max:255',  // ❌ Duplicado
        'cpf' => 'nullable|string|max:14|regex:/^\d{11}$/',
    ];
}
```

### Solução: Attributes/Metadata no Model

Usar Laravel Fortify style com atributos de validação:

```php
// app/Models/User.php
use Illuminate\Validation\Rules\Unique;

class User extends Model
{
    public static function validationRules(): array
    {
        return [
            'email' => ['required', 'email', 'max:255', new Unique('users', 'email')],
            'cpf' => ['nullable', 'regex:/^\d{11}$/'],
        ];
    }

    public static function validationMessages(): array
    {
        return [
            'email.unique' => 'E-mail já cadastrado',
            'cpf.regex' => 'CPF deve conter 11 dígitos',
        ];
    }
}

// app/Http/Requests/UserRequest.php
class UserRequest extends Request
{
    public function commonRules(): array
    {
        return User::validationRules();
    }

    public function messages(): array
    {
        return User::validationMessages();
    }
}
```

### Implementação Gradual

**Fase 1** (3 meses):
- Criar trait `HasValidationRules` em Model base
- Aplicar em 5 Requests principais (User, Service, Sale, Patient, Business)
- Documentar padrão

**Fase 2** (6 meses):
- Migrar todos os Requests existentes
- Considerar package tipo [laravel-model-validation](https://github.com/laravel-validation/model-validation)

**Fase 3** (12 meses):
- Geração automática via Artisan command
- Cache de validações em produção

### Benefícios

✅ Single source of truth  
✅ Menos duplicação  
✅ Mais fácil refatoração  
✅ Type-safe com IDE hints  

---

## 📦 2. Form Objects (DDD Pattern)

### Problema Atual

Validação está **acoplada ao HTTP** (FormRequest):
- Hard to test sem framework
- Lógica de negócio fica no Request
- Reutilização em Artisan commands é chata

### Solução: Separar Validação de HTTP

**Form Object** = validação + transformação de dados, **independente de HTTP**:

```php
// app/Forms/CreateUserForm.php
namespace App\Forms;

class CreateUserForm
{
    public function __construct(
        public string $name,
        public string $email,
        public string $password,
        public ?string $cpf = null,
        public ?string $phone = null,
    ) {}

    public static function validate(array $data): self
    {
        $validated = validator($data, [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:8|confirmed',
            'cpf' => 'nullable|regex:/^\d{11}$/|unique:users,cpf',
            'phone' => 'nullable|regex:/^\+?\d{10,15}$/',
        ], [
            'cpf.regex' => 'CPF deve conter 11 dígitos',
            'phone.regex' => 'Telefone inválido',
        ])->validate();

        return new self(...$validated);
    }

    public static function fromRequest(UserRequest $request): self
    {
        return self::validate($request->all());
    }
}

// app/Http/Requests/UserRequest.php
class UserRequest extends Request
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Delegate to Form Object
        return CreateUserForm::getRules();
    }

    public function getForm(): CreateUserForm
    {
        return CreateUserForm::fromRequest($this);
    }
}

// app/Http/Controllers/UserController.php
class UserController extends Controller
{
    public function store(UserRequest $request)
    {
        $form = $request->getForm();
        $user = User::create([
            'name' => $form->name,
            'email' => $form->email,
            'password' => bcrypt($form->password),
            'cpf' => $form->cpf,
        ]);

        return UserResource::make($user);
    }
}

// app/Console/Commands/CreateUserCommand.php
class CreateUserCommand extends Command
{
    public function handle()
    {
        $form = CreateUserForm::validate([
            'name' => $this->ask('Nome?'),
            'email' => $this->ask('E-mail?'),
            'password' => $this->secret('Senha?'),
        ]);

        User::create($form->toArray());
    }
}
```

### Exemplo com Service Layer

```php
// app/Services/UserService.php
class UserService
{
    public function create(CreateUserForm $form): User
    {
        return User::create([
            'name' => $form->name,
            'email' => $form->email,
            'password' => bcrypt($form->password),
        ]);
    }

    public function update(UpdateUserForm $form, User $user): User
    {
        $user->update($form->toArray());
        return $user;
    }
}

// Uso em controller
public function store(UserRequest $request, UserService $service)
{
    $form = CreateUserForm::fromRequest($request);
    $user = $service->create($form);

    return UserResource::make($user);
}

// Uso em command
$form = CreateUserForm::validate([...]);
$user = $service->create($form);
```

### Implementação Gradual

**Fase 1** (6 meses):
- Criar Form Objects para 3 casos principais
- Documentar padrão
- Testar com Artisan commands

**Fase 2** (12 meses):
- Migrar todos os Requests complexos
- Criar base class `FormObject` com traits comuns

### Benefícios

✅ Reutilizável (HTTP, Artisan, Events)  
✅ Testável independente de Request  
✅ Melhor separação de responsabilidades  
✅ Type-safe data transfer objects  

---

## ✏️ 3. Custom Validation Rules

### Problema Atual

Validações complexas ficam em `messages()` ou em Rules inline:

```php
// ❌ Chato para validações complexas
'cpf' => 'nullable|regex:/^\d{11}$/',  // Hard to test
```

### Solução: Custom Rules

```php
// app/Rules/CpfRule.php
namespace App\Rules;

use Illuminate\Contracts\Validation\Rule;

class CpfRule implements Rule
{
    public function passes($attribute, $value): bool
    {
        if (empty($value)) {
            return true;
        }

        // Remove mascara
        $cpf = preg_replace('/\D/', '', $value);

        // Validação real de CPF (algoritmo)
        if (strlen($cpf) !== 11) {
            return false;
        }

        // Verifica dígitos verificadores
        for ($i = 0; $i < 2; $i++) {
            $sum = 0;
            for ($j = 0; $j < 9 + $i; $j++) {
                $sum += $cpf[$j] * (10 + $i - $j);
            }
            $digit = ((10 * $sum) % 11) % 10;
            if ($cpf[9 + $i] != $digit) {
                return false;
            }
        }

        return true;
    }

    public function message(): string
    {
        return 'CPF inválido';
    }
}

// app/Http/Requests/UserRequest.php
class UserRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'cpf' => ['nullable', new CpfRule()],
        ];
    }
}
```

### Validações Complexas Recomendadas

1. **CpfRule** - validar CPF com algoritmo real
2. **PhoneRule** - validar telefone por país
3. **BusinessHoursRule** - validar horário dentro de horários comerciais
4. **AppointmentAvailabilityRule** - validar disponibilidade de agendamento

### Implementação

**Fase 1** (3 meses):
- Criar `CpfRule` e `PhoneRule`
- Aplicar em UserRequest

**Fase 2** (6 meses):
- Criar domain-specific rules (Appointments, Schedule, etc.)

### Benefícios

✅ Lógica de validação testável  
✅ Reutilizável em múltiplos Requests  
✅ Mais legível que regex  
✅ Facilita manutenção  

---

## 🔄 4. Validação em Multiple Stages

### Problema Atual

Validação é **tudo ou nada**:
- POST falha se qualquer campo inválido
- Sem feedback parcial

### Solução: Staged Validation

```php
// app/Http/Requests/AppointmentRequest.php
class AppointmentRequest extends Request
{
    /**
     * Validações que rodam SEMPRE
     */
    public function rules(): array
    {
        return [
            'professional_id' => 'required|integer|exists:users,id',
            'patient_id' => 'required|integer|exists:users,id',
        ];
    }

    /**
     * Validações que rodam APÓS rules() se não houver erro
     */
    public function afterValidation(): void
    {
        $validator = $this->validator;

        if ($validator->fails()) {
            return;
        }

        // Neste ponto sabemos que professional_id e patient_id são válidos
        $professional = User::find($this->professional_id);
        $patient = User::find($this->patient_id);

        // Validações de negócio
        if ($professional->trashed()) {
            $validator->errors()->add('professional_id', 'Profissional deletado');
        }

        if (!$professional->canSeePatient($patient)) {
            $validator->errors()->add('patient_id', 'Acesso negado');
        }
    }

    public function messages(): array
    {
        return [
            'professional_id.exists' => 'Profissional não encontrado',
        ];
    }
}
```

### Exemplo com Service

```php
// Validação estruturada
$form = AppointmentForm::validate($data);  // Phase 1: Basic validation
$service->validateAvailability($form);      // Phase 2: Business logic
$service->checkConflicts($form);            // Phase 3: Domain logic
```

### Benefícios

✅ Validações complexas em ordem lógica  
✅ Melhor feedback de erro  
✅ Preparação para processamento assíncrono  

---

## 📋 Roadmap

### Timeline Estimada

```
Q3 2025 (Agora)
├─ P1: ✅ COMPLETO - messages() em regex
├─ P2: ✅ COMPLETO - Array-based standardization
└─ P3: Proposals (este documento)

Q4 2025
├─ Custom Validation Rules
│  └─ CpfRule, PhoneRule
└─ Form Objects (piloto)
    └─ CreateUserForm, UpdateUserForm

Q1 2026
├─ Model Validation Rules (Traits)
└─ Form Objects (rollout)
    └─ Migrar 5 Requests principais

Q2-Q3 2026
├─ Automated Validation Generation
└─ Complete Form Objects Migration
    └─ Todos os Requests com Form Objects

Q4 2026+
├─ Advanced: Staged Validation
├─ Advanced: Async Validation
└─ Advanced: Validation Caching
```

### Priority Matrix

```
HIGH IMPACT + LOW EFFORT
├─ Custom Validation Rules (CpfRule)
├─ Form Objects (CreateUserForm)
└─ Model Validation Traits

HIGH IMPACT + MEDIUM EFFORT
├─ Form Objects Migration
├─ Validation Generation
└─ Staged Validation

LOW IMPACT / NICE TO HAVE
├─ Validation Caching
├─ Async Validation
└─ Advanced Pipelines
```

---

## 📚 Referências

- [Laravel Validation](https://laravel.com/docs/12.x/validation)
- [Laravel Fortify](https://github.com/laravel/fortify)
- [PHP-DDD Form Objects](https://github.com/EventSaucery/EventSauce)
- [Custom Rules](https://laravel.com/docs/12.x/validation#custom-validation-rules)

---

**Status**: 📋 Proposal  
**Next Review**: 2025-09-17  
**Owner**: Sistema Clínica Team
