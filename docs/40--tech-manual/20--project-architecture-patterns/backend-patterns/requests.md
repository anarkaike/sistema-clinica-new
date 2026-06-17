---
title: Padrões de Form Requests (Validação)
subtitle: CommonRules, Sync Requests e Mensagens Customizadas
description: Guia completo sobre validação de entrada com FormRequests no Laravel + Orion.
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](./README.md) > Requests

# 🛡️ Form Requests (Validação)

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Guia definitivo para validação de entrada com Form Requests. Padrões consolidados, exemplos e recomendações.**

> 📅 **Última Atualização**: 2025-06-17 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Controllers](./controllers.md) • [Resources](./resources.md) • [Services](./services.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Padrões](#-padrões-consolidados) • [Exemplos](#-exemplos-completos) • [Best Practices](#-best-practices)

## 📂 Visão Geral

Toda entrada de dados no sistema é validada via `FormRequest`. Não use `$request->validate()` diretamente em controllers.

**Princípios**:
1. Validação antes de lógica de negócio
2. Contrato explícito entre cliente e servidor
3. Mensagens de erro customizadas quando necessário
4. Autorização integrada via `authorize()`

**Localização**: `App\Http\Requests`

---

## 🏗️ Padrões Consolidados

### Padrão 1: CommonRules (Orion-based) — 59% dos Requests

Usado para **operações CRUD padrão** em entidades que herdam de `Orion\Http\Requests\Request`.

#### Estrutura

```php
namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class ServiceRequest extends Request
{
    /**
     * Regras aplicadas a TODAS as operações (create, read, update, delete)
     */
    public function commonRules(): array
    {
        return [
            'business_id' => 'required|integer|exists:businesses,business_id',
            'service_categorie_id' => 'integer|exists:service_categories,service_categorie_id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric',
            'is_active' => 'required|boolean',
        ];
    }

    /**
     * Regras específicas para criação (POST)
     * Sobrescreve ou estende commonRules()
     */
    public function storeRules(): array
    {
        return [
            // Sobrescreve regras de commonRules se necessário
        ];
    }

    /**
     * Regras específicas para atualização (PATCH)
     * Sobrescreve ou estende commonRules()
     */
    public function updateRules(): array
    {
        return [
            'business_id' => 'sometimes|integer|exists:businesses,business_id',
            'name' => 'sometimes|string|max:255',
            'price' => 'sometimes|numeric',
        ];
    }
}
```

#### Quando Usar

✅ Operações CRUD em ResourceControllers (via Orion)  
✅ Validação de Fields que aparecem em criar e atualizar  
✅ Unique/exists constraints  

#### Fluxo de Validação

```
POST /services
└─> storeRules() sobrescreve commonRules()

PATCH /services/123
└─> updateRules() sobrescreve commonRules()

GET /services (read)
└─> Orion usa commonRules() (apenas leitura)
```

---

### Padrão 2: BaseSyncRequest (Sync-specific) — 35% dos Requests

Usado para **endpoints de sincronização offline-first**.

#### Estrutura

```php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

abstract class BaseSyncRequest extends FormRequest
{
    /**
     * Se false, business_id é opcional
     */
    protected bool $requireBusinessExists = true;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $businessRules = ['required', 'integer'];
        if ($this->requireBusinessExists) {
            $businessRules[] = 'exists:businesses,business_id';
        }

        return [
            'business_id' => $businessRules,
            'updated_since' => ['nullable', 'date'],
            'exclude_ids' => ['nullable', 'array'],
            'exclude_ids.*' => ['nullable', 'integer'],
        ];
    }
}

class SyncServicesRequest extends BaseSyncRequest
{
    // Herda todas as regras de BaseSyncRequest
}

class SyncUsersRequest extends BaseSyncRequest
{
    protected bool $requireBusinessExists = false; // Users são globais

    public function rules(): array
    {
        // Sobrescreve se necessário
        return parent::rules();
    }
}
```

#### Quando Usar

✅ Endpoints `/sync/*` para sincronização offline-first  
✅ Replicação de dados com timestamp (`updated_since`)  
✅ Exclusão de IDs (`exclude_ids`)  

#### Diferenças vs. CommonRules

| Aspecto | CommonRules | BaseSyncRequest |
|---------|-------------|-----------------|
| Base Class | `Orion\Http\Requests\Request` | `Illuminate\Foundation\Http\FormRequest` |
| Métodos | `commonRules()`, `storeRules()`, `updateRules()` | `rules()` (singular) |
| Uso | CRUD ResourceController | Sync endpoints |
| Estrutura | Separação por operação | Uma base reutilizável |

---

### Padrão 3: Custom FormRequest (Casos Especiais)

Para **operações não-CRUD** ou **lógica customizada**.

```php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Público
    }

    public function rules(): array
    {
        return [
            'email' => 'required|string|email',
            'password' => 'required|string|min:8',
            'remember' => 'boolean',
        ];
    }

    public function messages(): array
    {
        return [
            'email.email' => 'E-mail inválido',
            'password.min' => 'Senha deve ter no mínimo 8 caracteres',
        ];
    }
}
```

---

## 📚 Exemplos Completos

### Exemplo 1: Validação com Unique (User)

```php
namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Orion\Http\Requests\Request;

class UserRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'email' => 'required|string|max:255|email',
            'cpf' => 'nullable|string|max:14|regex:/^\d{11}$/',
            'phone' => 'nullable|string|max:20',
            'is_active' => 'nullable|boolean',
        ];
    }

    public function storeRules(): array
    {
        return [
            'password' => 'required|string|min:8|confirmed',
            'password_confirmation' => 'required|string|min:8',
            'email' => 'required|string|email|unique:users,email',
            'cpf' => 'nullable|string|regex:/^\d{11}$/|unique:users,cpf',
        ];
    }

    public function updateRules(): array
    {
        return [
            'email' => [
                'required',
                'string',
                'email',
                Rule::unique('users', 'email')->ignore($this->route('user')),
            ],
            'cpf' => [
                'nullable',
                'string',
                'regex:/^\d{11}$/',
                Rule::unique('users', 'cpf')->ignore($this->route('user')),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'cpf.regex' => 'CPF deve conter 11 dígitos',
            'cpf.unique' => 'CPF já cadastrado',
            'email.unique' => 'E-mail já cadastrado',
            'password.confirmed' => 'Senhas não conferem',
        ];
    }
}
```

---

### Exemplo 2: Array Aninhado (Sale Items)

```php
namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class SaleRequest extends Request
{
    public function commonRules(): array
    {
        return [
            'business_id' => 'required|integer|exists:businesses,business_id',
            'user_patient_id' => 'required|integer|exists:user_patients,user_patient_id',
            'total_amount' => 'required|numeric|min:0',
            'discount_amount' => 'required|numeric|min:0',
            'final_amount' => 'required|numeric|min:0',
            'payment_method' => 'required|string|in:credit_card,debit_card,cash',
            
            // Array aninhado: items.*.field
            'items' => 'required|array|min:1',
            'items.*.service_id' => 'required|integer|exists:services,service_id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
            'items.*.total_price' => 'required|numeric|min:0',
            'items.*.notes' => 'nullable|string|max:500',
        ];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [
            'items' => 'sometimes|array|min:1',
            'items.*.service_id' => 'sometimes|integer|exists:services,service_id',
            'items.*.quantity' => 'sometimes|integer|min:1',
        ];
    }

    public function messages(): array
    {
        return [
            'items.required' => 'Venda deve conter pelo menos 1 item',
            'items.min' => 'Venda deve conter pelo menos 1 item',
            'items.*.service_id.required' => 'Serviço é obrigatório',
            'items.*.quantity.min' => 'Quantidade mínima é 1',
        ];
    }
}
```

---

### Exemplo 3: Autorização com Policy

```php
namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class AppointmentRequest extends Request
{
    public function authorize(): bool
    {
        // Verifica se usuário pode editar agendamento
        $appointment = $this->route('appointment');
        return $this->user()->can('update', $appointment);
    }

    public function commonRules(): array
    {
        return [
            'business_id' => 'required|integer|exists:businesses,business_id',
            'patient_id' => 'required|integer|exists:users,user_id',
            'professional_id' => 'required|integer|exists:users,user_id',
            'service_id' => 'required|integer|exists:services,service_id',
            'scheduled_at' => 'required|date|after:now',
            'notes' => 'nullable|string|max:1000',
        ];
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [
            'scheduled_at' => 'sometimes|date|after:now',
            'notes' => 'sometimes|nullable|string|max:1000',
        ];
    }
}
```

---

## 🎯 Best Practices

### 1. Use Array-based Rules com `Rule::*`

```php
// ✅ Melhor: Array-based para regras complexas
'email' => [
    'required',
    'string',
    'email',
    Rule::unique('users', 'email')->ignore($this->route('user')),
]

// ❌ Evitar: String-based com regras complexas
'email' => 'required|string|email|unique:users,email'
```

**Por quê?** Array-based é mais legível, e `Rule::*` permite lógica condicional.

---

### 2. Sempre Implemente `messages()` para Regex

```php
// ✅ BOM
public function rules(): array
{
    return [
        'cpf' => 'required|string|regex:/^\d{11}$/',
    ];
}

public function messages(): array
{
    return [
        'cpf.regex' => 'CPF deve conter 11 dígitos',
    ];
}

// ❌ RUIM: Mensagem genérica
// "The cpf field format is invalid" (inglês, confuso)
```

---

### 3. Use `sometimes` em updateRules

```php
// ✅ CORRETO: PATCH permite campos parciais
public function updateRules(): array
{
    return [
        'name' => 'sometimes|string|max:255',
        'email' => 'sometimes|string|email|unique:users,email',
    ];
}

// ❌ ERRADO: POST seria `required`, PATCH deveria ser `sometimes`
public function updateRules(): array
{
    return [
        'name' => 'required|string|max:255',
    ];
}
```

---

### 4. Valide Relacionamentos

```php
// ✅ CORRETO: Verifica se related exists
'service_id' => 'required|integer|exists:services,service_id',

// ❌ RUIM: Sem validação
'service_id' => 'required|integer',
```

---

### 5. Ordene Rules Logicamente

```php
// ✅ Ordem: type → constraints → uniqueness → custom
'email' => [
    'required',              // tipo
    'string',
    'max:255',               // constraints
    'email',
    Rule::unique('users'),   // uniqueness
]
```

---

### 6. Documente Regras Complexas

```php
// ✅ Comentários para lógica não-óbvia
public function rules(): array
{
    // Sync endpoint: retorna dados modificados desde $updated_since
    // exclude_ids evita reenviar dados já conhecidos
    return [
        'updated_since' => ['nullable', 'date'],
        'exclude_ids' => ['nullable', 'array'],
        'exclude_ids.*' => ['nullable', 'integer'],
    ];
}
```

---

## ❌ Anti-patterns

### ❌ Validação em Controller

```php
// ERRADO
public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string',
    ]);
}

// CORRETO
public function store(UserRequest $request)
{
    // $request é automaticamente validado
}
```

---

### ❌ Omitir authorize()

```php
// ❌ NÃO OMITA: Sempre tenha authorize(), mesmo se retornar true
class PublicFormRequest extends Request
{
    // Falta: public function authorize()
}

// ✅ CORRETO
public function authorize(): bool
{
    return true; // Explícito
}
```

---

### ❌ Regras Incompletas em Update

```php
// ❌ ERRADO: Esqueceu unique ignore
public function updateRules(): array
{
    return [
        'email' => 'sometimes|string|email|unique:users,email', // ERRO!
    ];
}

// ✅ CORRETO
public function updateRules(): array
{
    return [
        'email' => [
            'sometimes',
            'string',
            'email',
            Rule::unique('users', 'email')->ignore($this->route('user')),
        ],
    ];
}
```

---

## 📊 Checklist para Novos Requests

- [ ] Classe estende `Orion\Http\Requests\Request` ou `FormRequest`?
- [ ] Implementa `commonRules()` ou `rules()` com todas as validações?
- [ ] Implementa `storeRules()` para POST (se Orion)?
- [ ] Implementa `updateRules()` para PATCH (se Orion)?
- [ ] `updateRules()` usa `sometimes` ou sem regra obrigatória?
- [ ] Regras com `unique` usam `Rule::unique()->ignore()`?
- [ ] Regras com regex implementam `messages()`?
- [ ] `authorize()` está implementado (mesmo se retornar true)?
- [ ] Arrays aninhados validam cada item (`.*.field`)?
- [ ] Relacionamentos validam com `exists`?
- [ ] Nomes de campos são snake_case?

---

## 📚 Recursos

- [Laravel Documentation: Form Requests](https://laravel.com/docs/12.x/validation#form-request-validation)
- [Laravel Validation Rules](https://laravel.com/docs/12.x/validation#available-validation-rules)
- [Orion Documentation: Request Handling](https://github.com/tailflow/laravel-orion)

---

**Última Revisão**: 2025-06-17  
**Próxima Revisão**: 2025-09-17
