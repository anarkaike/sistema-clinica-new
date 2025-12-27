---
title: Repositories
subtitle: Camada de Acesso a Dados e Abstração
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Padrões de Backend](README.md)

# 🗄️ Repositories - Camada de Acesso a Dados

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

## Visão Geral

**Repositories** são classes que encapsulam lógica de acesso a dados, abstraindo queries Eloquent e facilitando testes e manutenção.

## Quando Usar Repositories

### ✅ Usar Repository Quando:

1. **Abstrair queries complexas** do Controller
2. **Facilitar testes** (mock de Repository)
3. **Centralizar lógica de acesso a dados**
4. **Trocar implementação** de acesso a dados facilmente

### ❌ Não Usar Repository Quando:

1. **Queries simples** (pode usar Model diretamente)
2. **Lógica de negócio** (use Service)
3. **Validação** (use Form Request)

## Estrutura Básica

### Interface

```php
<?php

namespace App\Repositories\Contracts;

use App\Models\User;

interface UserRepositoryInterface
{
    public function all();
    
    public function find($id): ?User;
    
    public function create(array $data): User;
    
    public function update($id, array $data): bool;
    
    public function delete($id): bool;
    
    // Métodos específicos
    public function findByEmail(string $email): ?User;
}
```

### Implementação

```php
<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;

class UserRepository implements UserRepositoryInterface
{
    public function all()
    {
        return User::query()->paginate();
    }

    public function find($id): ?User
    {
        return User::query()->find($id);
    }

    public function create(array $data): User
    {
        return User::create($data);
    }

    public function update($id, array $data): bool
    {
        return User::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return User::query()->whereKey($id)->delete() > 0;
    }

    public function findByEmail(string $email): ?User
    {
        return User::query()->where('email', $email)->first();
    }
}
```

## Registro no ServiceProvider

Todos os Repositories são registrados no `AppServiceProvider::register()`:

```php
public function register(): void
{
    $this->app->bind(
        \App\Repositories\Contracts\UserRepositoryInterface::class,
        \App\Repositories\UserRepository::class
    );
    
    $this->app->bind(
        \App\Repositories\Contracts\BusinessRepositoryInterface::class,
        \App\Repositories\BusinessRepository::class
    );
    
    // ... outros repositories
}
```

## Uso em Controllers

### Injeção de Dependência

```php
<?php

namespace App\Http\Controllers\Api;

use App\Repositories\Contracts\UserRepositoryInterface;

class UserController extends ResourceController
{
    public function __construct(
        protected UserRepositoryInterface $repository
    ) {
        parent::__construct();
    }
    
    public function show($id)
    {
        $user = $this->repository->find($id);
        
        if (!$user) {
            abort(404);
        }
        
        return UserResource::make($user);
    }
}
```

### Exemplo: PasswordResetController

**Arquivo:** `app/Http/Controllers/Api/PasswordResetController.php`

**Uso de múltiplos Repositories:**

```php
public function __construct(
    protected UserRepositoryInterface $userRepository,
    protected PasswordResetTokenRepositoryInterface $tokenRepository,
    protected MembershipRepositoryInterface $membershipRepository
) {
}

public function request(Request $request): JsonResponse
{
    $email = $request->input('email');
    
    $user = $this->userRepository->findByEmail($email);
    if (!$user) {
        return response()->json(['success' => false], 404);
    }
    
    $existing = $this->tokenRepository->findByEmail($email);
    // ... lógica de reset
    
    $membership = $this->membershipRepository->findByUserId($user->id);
    // ... notificação
}
```

## Métodos Específicos

### Query Builder

Para casos onde é necessário usar scopes ou queries complexas:

```php
interface RoleRepositoryInterface
{
    public function query(): Builder;
}

class RoleRepository implements RoleRepositoryInterface
{
    public function query(): Builder
    {
        return Role::query();
    }
}

// Uso no Controller
$changedQuery = $this->repository->query()
    ->changedSince($since)
    ->excludeIds($excludeIds);
```

### Métodos Customizados

```php
interface PasswordResetTokenRepositoryInterface
{
    public function findByEmail(string $email): ?PasswordResetToken;
    
    public function updateOrCreate(array $attributes, array $values): PasswordResetToken;
    
    public function deleteByEmail(string $email): bool;
}
```

## Boas Práticas

### 1. Usar Interfaces

✅ **Bom:**
```php
public function __construct(
    protected UserRepositoryInterface $repository
) {
}
```

❌ **Ruim:**
```php
public function __construct(
    protected UserRepository $repository
) {
}
```

### 2. Retornar Tipos Específicos

✅ **Bom:**
```php
public function find($id): ?User
{
    return User::query()->find($id);
}
```

### 3. Métodos Específicos para Queries Comuns

✅ **Bom:**
```php
public function findByEmail(string $email): ?User
{
    return User::query()->where('email', $email)->first();
}
```

### 4. Evitar Lógica de Negócio

✅ **Bom:**
```php
public function update($id, array $data): bool
{
    return User::query()->whereKey($id)->update($data) > 0;
}
```

❌ **Ruim:**
```php
public function update($id, array $data): bool
{
    // Lógica de negócio não deve estar aqui
    if ($data['status'] === 'inactive') {
        // Enviar notificação, etc.
    }
    return User::query()->whereKey($id)->update($data) > 0;
}
```

## Padrão de Nomenclatura

- **Interface**: `{Model}RepositoryInterface` (ex: `UserRepositoryInterface`)
- **Implementação**: `{Model}Repository` (ex: `UserRepository`)
- **Diretório**: `app/Repositories/` e `app/Repositories/Contracts/`

## Controllers Refatorados

Os seguintes Controllers foram refatorados para usar Repositories:

- `BusinessController` - Usa `BusinessRepository` e `BusinessService`
- `ServiceCategoryController` - Usa `ServiceCategoryRepository` e `ServiceCategoryService`
- `SaleController` - Usa `SaleRepository`
- `AppointmentController` - Usa `AppointmentRepository`
- `ServiceController` - Usa `ServiceRepository`
- `UserController` - Usa `UserRepository`
- `MembershipController` - Usa `MembershipRepository`
- `RoleController` - Usa `RoleRepository`
- `PatientController` - Usa `UserPatientRepository`
- `PasswordResetController` - Usa múltiplos Repositories
- `AuthController` - Usa `UserRepository`
- `BusinessUnitController` - Usa `BusinessUnitRepository` e `BusinessUnitService`
- `TransactionController` - Usa `TransactionRepository`

## Referências

- **Exemplos**: 
  - `app/Repositories/UserRepository.php`
  - `app/Repositories/BusinessRepository.php`
  - `app/Repositories/PasswordResetTokenRepository.php`
  - `app/Http/Controllers/Api/PasswordResetController.php` - Uso de múltiplos Repositories
  - `app/Http/Controllers/Api/BusinessController.php` - Uso de Repository e Service

---

**Última atualização**: 2025-01-XX
