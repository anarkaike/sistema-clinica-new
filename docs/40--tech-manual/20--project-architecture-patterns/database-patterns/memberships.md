---
title: Memberships
subtitle: Relacionamento Users ↔ Business
description: Arquitetura de relacionamento N:N entre usuários e businesses.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Database Patterns](README.md) > Memberships

# 👥 Memberships

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Arquitetura crítica de relacionamento muitos-para-muitos entre usuários e tenants (businesses).**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Multi-Tenancy](../backend-patterns/multi-tenancy.md) • [Models](../backend-patterns/models.md) • [Users Entity](../../../40--entities/entities/users.entity.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Estrutura](#-estrutura-do-banco) • [Regras](#-regras-de-negócio)

> ⚠️ **CRÍTICO PARA AGENTES DE IA**: Este é um conceito fundamental que **DEVE** ser sempre considerado ao trabalhar com usuários no sistema.

## 🔭 Visão Geral
> - [Authorization](../backend-patterns/authorization.md) - Policies e autorização

## ⚠️ REGRA CRÍTICA: Users NÃO têm business_id

**IMPORTANTE**: A tabela `users` **NÃO possui** a coluna `business_id` diretamente. 

O relacionamento entre `users`, `business`, `business_unit` e `role` é feito **EXCLUSIVAMENTE** através da tabela `memberships`.

### ❌ ERRADO (Nunca Faça Isso)

```php
// ❌ ERRADO: users não tem business_id
$users = User::where('business_id', $businessId)->get();

// ❌ ERRADO: Tentar acessar business_id direto
$user->business_id; // NULL ou erro
```

### ✅ CORRETO (Sempre Faça Assim)

```php
// ✅ CORRETO: Filtrar via relacionamento memberships
$users = User::whereHas('memberships', function ($q) use ($businessId) {
    $q->where('business_id', $businessId);
})->get();

// ✅ CORRETO: Usar scope forBusiness() (já implementado no modelo User)
$users = User::forBusiness($businessId)->get();

// ✅ CORRETO: Acessar business através de membership
$membership = $user->memberships()->where('business_id', $businessId)->first();
$businessId = $membership->business_id;
```

## Estrutura da Tabela memberships

### Schema

```sql
CREATE TABLE memberships (
    membership_id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    business_id BIGINT NOT NULL,
    business_unit_id BIGINT NULL,
    role_id BIGINT NOT NULL,
    status VARCHAR(255) NULL,
    status_lookup_id BIGINT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    deleted_at TIMESTAMP,
    
    UNIQUE(user_id, business_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (business_id) REFERENCES businesses(business_id),
    FOREIGN KEY (business_unit_id) REFERENCES business_units(business_unit_id),
    FOREIGN KEY (role_id) REFERENCES roles(role_id)
);
```

### Campos Principais

- **`membership_id`**: Chave primária
- **`user_id`**: Referência ao usuário (FK para `users.id`)
- **`business_id`**: Referência ao business/tenant (FK para `businesses.business_id`)
- **`business_unit_id`**: Referência opcional à unidade de negócio (FK para `business_units.business_unit_id`)
- **`role_id`**: Referência ao papel/função do usuário (FK para `roles.role_id`)
- **`status_lookup_id`**: Status da membership (ativo/inativo/etc)

### Constraints Importantes

1. **Unique Constraint**: `(user_id, business_id)` - Um usuário pode ter apenas uma membership por business
2. **Soft Deletes**: A tabela usa soft deletes (`deleted_at`)
3. **Multi-tenancy**: O relacionamento permite que um usuário pertença a múltiplos businesses

## Modelos Eloquent

### Model Membership

```php
// app/Models/Membership.php
class Membership extends Model
{
    protected $table = 'memberships';
    protected $primaryKey = 'membership_id';
    
    protected $fillable = [
        'user_id', 
        'business_id', 
        'business_unit_id', 
        'role_id', 
        'status_lookup_id'
    ];
    
    // Relacionamentos
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
    
    public function business()
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }
    
    public function businessUnit()
    {
        return $this->belongsTo(BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }
    
    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id', 'role_id');
    }
}
```

### Model User

```php
// app/Models/User.php
class User extends Authenticatable
{
    // ❌ NÃO TEM business_id diretamente
    
    // ✅ Relacionamento via memberships
    public function memberships()
    {
        return $this->hasMany(Membership::class, 'user_id', 'id');
    }
    
    // ✅ Scope para filtrar por business
    public function scopeForBusiness($query, int $businessId)
    {
        return $query->whereHas('memberships', function ($q) use ($businessId) {
            $q->where('business_id', $businessId);
        });
    }
    
    // ✅ Helper para obter membership de um business específico
    public function membershipForBusiness(int $businessId): ?Membership
    {
        return $this->memberships()
            ->where('business_id', $businessId)
            ->whereNull('deleted_at')
            ->first();
    }
    
    // ✅ Helper para obter role em um business específico
    public function roleInBusiness(int $businessId): ?Role
    {
        $membership = $this->membershipForBusiness($businessId);
        return $membership?->role;
    }
}
```

## Padrões de Uso

### 1. Filtrar Usuários por Business

```php
// ✅ Padrão correto: usar scope forBusiness()
$users = User::forBusiness($businessId)->get();

// ✅ Alternativa: whereHas explícito
$users = User::whereHas('memberships', function ($q) use ($businessId) {
    $q->where('business_id', $businessId)
      ->whereNull('deleted_at'); // Considerar apenas ativas
})->get();
```

### 2. Obter Business de um Usuário

```php
// ✅ Obter todos os businesses de um usuário
$businesses = $user->memberships()
    ->whereNull('deleted_at')
    ->with('business')
    ->get()
    ->pluck('business');

// ✅ Obter business específico
$membership = $user->membershipForBusiness($businessId);
$business = $membership?->business;
```

### 3. Obter Role de um Usuário em um Business

```php
// ✅ Obter role do usuário em um business específico
$role = $user->roleInBusiness($businessId);

// ✅ Alternativa direta via membership
$membership = $user->memberships()
    ->where('business_id', $businessId)
    ->whereNull('deleted_at')
    ->with('role')
    ->first();
    
$role = $membership?->role;
```

### 4. Criar Nova Membership

```php
// ✅ Criar membership (usuário ingressando em um business)
$membership = Membership::create([
    'user_id' => $userId,
    'business_id' => $businessId,
    'business_unit_id' => $businessUnitId, // opcional
    'role_id' => $roleId,
    'status_lookup_id' => $statusId, // opcional
]);

// ✅ Ou usando relacionamento
$user->memberships()->create([
    'business_id' => $businessId,
    'business_unit_id' => $businessUnitId,
    'role_id' => $roleId,
]);
```

### 5. Validar Se Usuário Pertence a um Business

```php
// ✅ Verificar se usuário tem membership ativa
$hasMembership = $user->memberships()
    ->where('business_id', $businessId)
    ->whereNull('deleted_at')
    ->exists();

// ✅ Usando helper (se implementado)
$hasMembership = $user->membershipForBusiness($businessId) !== null;
```

## Queries e Performance

### Eager Loading

```php
// ✅ Sempre usar eager loading para evitar N+1
$users = User::with(['memberships.business', 'memberships.role'])
    ->forBusiness($businessId)
    ->get();

// ✅ Para membership específica
$users = User::with(['memberships' => function ($q) use ($businessId) {
    $q->where('business_id', $businessId)
      ->with('business', 'role', 'businessUnit');
}])->forBusiness($businessId)->get();
```

### Índices Recomendados

```sql
-- Índices para performance
CREATE INDEX idx_memberships_user_id ON memberships(user_id);
CREATE INDEX idx_memberships_business_id ON memberships(business_id);
CREATE INDEX idx_memberships_user_business ON memberships(user_id, business_id);
CREATE INDEX idx_memberships_deleted_at ON memberships(deleted_at);
```

## Casos de Uso Comuns

### 1. Controllers - Listar Usuários de um Business

```php
// ✅ CORRETO
public function index(Request $request)
{
    $businessId = TenantContext::fromRequest($request)->businessId();
    
    $users = User::forBusiness($businessId)
        ->with(['memberships' => function ($q) use ($businessId) {
            $q->where('business_id', $businessId)
              ->with('role', 'businessUnit');
        }])
        ->paginate();
        
    return UserResource::collection($users);
}

// ❌ ERRADO - Não funciona!
public function index(Request $request)
{
    $businessId = TenantContext::fromRequest($request)->businessId();
    
    // ❌ users não tem business_id!
    $users = User::where('business_id', $businessId)->paginate();
    
    return UserResource::collection($users);
}
```

### 2. Policies - Autorizar Acesso

```php
// ✅ CORRETO
public function view(User $user, User $targetUser): bool
{
    $businessId = TenantContext::fromRequest(request())->businessId();
    
    // Verificar se ambos pertencem ao mesmo business
    return $targetUser->memberships()
        ->where('business_id', $businessId)
        ->whereNull('deleted_at')
        ->exists();
}

// ❌ ERRADO
public function view(User $user, User $targetUser): bool
{
    $businessId = TenantContext::fromRequest(request())->businessId();
    
    // ❌ Não funciona - users não tem business_id!
    return $targetUser->business_id === $businessId;
}
```

### 3. Form Requests - Validação

```php
// ✅ CORRETO
public function rules(): array
{
    return [
        'user_id' => [
            'required',
            'integer',
            'exists:users,id',
            Rule::exists('memberships', 'user_id')
                ->where('business_id', $this->businessId())
                ->whereNull('deleted_at'),
        ],
    ];
}
```

### 4. Resources - Incluir Dados de Membership

```php
// ✅ CORRETO
public function toArray($request): array
{
    $businessId = TenantContext::fromRequest($request)->businessId();
    
    $membership = $this->membershipForBusiness($businessId);
    
    return [
        'id' => $this->id,
        'name' => $this->name,
        'email' => $this->email,
        'business_id' => $businessId, // ✅ Via membership
        'role' => new RoleResource($membership?->role),
        'business_unit' => new BusinessUnitResource($membership?->businessUnit),
    ];
}
```

## Frontend - Estrutura de Dados

### TypeScript Interfaces

```typescript
// resources/js/modules/users/domain/model.ts
export interface User {
  id: number;
  name: string;
  email: string;
  // ... outros campos
  // ❌ NÃO tem business_id aqui!
}

export interface Membership {
  membership_id: number;
  user_id: number;
  business_id: number;
  business_unit_id?: number;
  role_id: number;
  status_lookup_id?: number;
}

// ✅ Para obter business_id, use memberships
export interface UserWithMembership extends User {
  membership?: Membership;
}
```

### Filtragem Frontend

```typescript
// ✅ CORRETO: Filtrar via memberships
const users = allUsers.filter(user => 
  user.memberships?.some(m => 
    m.business_id === businessId && !m.deleted_at
  )
);

// ❌ ERRADO
const users = allUsers.filter(user => user.business_id === businessId);
```

## Erros Comuns e Como Evitá-los

### ❌ Erro 1: Assumir que users tem business_id

```php
// ❌ ERRADO
$user->business_id; // NULL ou erro

// ✅ CORRETO
$membership = $user->membershipForBusiness($businessId);
$businessId = $membership->business_id;
```

### ❌ Erro 2: Filtrar diretamente por business_id

```php
// ❌ ERRADO
User::where('business_id', $businessId)->get(); // Vazio!

// ✅ CORRETO
User::forBusiness($businessId)->get();
```

### ❌ Erro 3: Validar ownership direto

```php
// ❌ ERRADO
if ($user->business_id !== $businessId) {
    abort(403);
}

// ✅ CORRETO
if (!$user->memberships()->where('business_id', $businessId)->exists()) {
    abort(404); // 404, não 403
}
```

### ❌ Erro 4: Eager loading incorreto

```php
// ❌ ERRADO - N+1 queries
$users = User::forBusiness($businessId)->get();
foreach ($users as $user) {
    echo $user->memberships->first()->business->name; // N queries!
}

// ✅ CORRETO
$users = User::with(['memberships.business'])
    ->forBusiness($businessId)
    ->get();
```

## Checklist para Agentes de IA

Ao trabalhar com usuários, **SEMPRE** verifique:

- [ ] ❌ **NUNCA** assuma que `users` tem `business_id`
- [ ] ✅ **SEMPRE** use `User::forBusiness($businessId)` para filtrar
- [ ] ✅ **SEMPRE** use `whereHas('memberships')` em queries customizadas
- [ ] ✅ **SEMPRE** obtenha business_id via `$user->membershipForBusiness($businessId)`
- [ ] ✅ **SEMPRE** use eager loading: `with(['memberships.business', 'memberships.role'])`
- [ ] ✅ **SEMPRE** considere soft deletes: `whereNull('deleted_at')` em memberships
- [ ] ✅ **SEMPRE** valide membership antes de operações sensíveis
- [ ] ✅ **SEMPRE** retorne 404 (não 403) para usuários de outros tenants

## Referências

- **Model Membership**: `app/Models/Membership.php`
- **Model User**: `app/Models/User.php`
- **Migration**: `database/migrations/*_create_memberships_table.php`
- **Multi-Tenancy**: [Multi-Tenancy](../backend-patterns/multi-tenancy.md)
- **Models**: [Models](../backend-patterns/models.md)
- **Entidade Users**: [Entidade Users](../../40--entities/entities/users.entity.md)
