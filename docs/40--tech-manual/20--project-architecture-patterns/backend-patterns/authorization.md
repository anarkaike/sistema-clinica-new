---
title: Authorization
subtitle: Policies, Gates e Controle de Acesso
description: Padrões de autorização, policies e controle de acesso multi-tenant.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Authorization

# 🔐 Authorization

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Padrões de autorização utilizando Laravel Policies e Traits de controle de acesso multi-tenant.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Multi-Tenancy](multi-tenancy.md) • [Controllers](controllers.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Traits](#-enforcestenantownership-trait) • [Métodos](#-métodos-fornecidos) • [Customização](#-customizando-policies)

## Visão Geral

O sistema usa **Laravel Policies** para autorização, com um trait `EnforcesTenantOwnership` que valida automaticamente a propriedade de recursos por tenant.

## EnforcesTenantOwnership Trait

### Propósito

O trait `EnforcesTenantOwnership` fornece validação automática de ownership multi-tenant para todas as operações CRUD.

### Uso Básico

```php
<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePolicy
{
    use EnforcesTenantOwnership;
}
```

Isso já fornece todos os métodos necessários:
- `viewAny()` - Ver lista
- `view()` - Ver detalhes
- `create()` - Criar
- `update()` - Atualizar
- `delete()` - Excluir

### Como Funciona

#### Validação de Ownership

O trait valida que o recurso pertence ao tenant atual:

```php
protected function owns(User $user, Model $model): bool
{
    $userBiz = $this->userBusinessId($user);
    $modelBiz = $this->modelTenantId($model);
    
    if ($modelBiz === null) {
        return true; // Recurso global
    }
    
    return $userBiz !== null && $userBiz === $modelBiz;
}
```

#### Obtenção de business_id do Usuário

```php
protected function userBusinessId(User $user): ?int
{
    // 1. Tenta obter do TenantContext (header X-Business-Id)
    $ctx = TenantContext::fromRequest(request());
    $id = $ctx->businessId();
    
    if ($id) {
        // Valida que usuário tem membership no business
        $hasMembership = $user->memberships()
            ->where('business_id', $id)
            ->exists();
        if ($hasMembership) {
            return (int) $id;
        }
    }
    
    // 2. Fallback: primeira membership do usuário
    return $user->memberships()
        ->orderBy('created_at', 'desc')
        ->value('business_id');
}
```

#### Obtenção de business_id do Model

```php
protected function modelTenantId(Model $model): ?int
{
    // Tenta business_id primeiro
    if (isset($model->business_id) && (int) $model->business_id) {
        return (int) $model->business_id;
    }
    
    // Fallback: created_by_business_id
    if (isset($model->created_by_business_id) && (int) $model->created_by_business_id) {
        return (int) $model->created_by_business_id;
    }
    
    return null; // Recurso global
}
```

## Métodos Fornecidos

### `viewAny(User $user): bool`

Valida se usuário pode ver lista. **Padrão:** `true` (filtro de tenant é aplicado no Controller).

### `view(User $user, Model $model): bool`

Valida se usuário pode ver recurso específico:

```php
public function view(User $user, Service $service): bool
{
    return $this->owns($user, $service);
}
```

### `create(User $user): bool`

Valida se usuário pode criar recurso:

```php
public function create(User $user): bool
{
    return $this->userBusinessId($user) !== null;
}
```

### `update(User $user, Model $model): bool`

Valida se usuário pode atualizar recurso:

```php
public function update(User $user, Service $service): bool
{
    return $this->owns($user, $service);
}
```

### `delete(User $user, Model $model): bool`

Valida se usuário pode excluir recurso:

```php
public function delete(User $user, Service $service): bool
{
    return $this->owns($user, $service);
}
```

## Customizando Policies

### Adicionar Regras Customizadas

```php
class ServicePolicy
{
    use EnforcesTenantOwnership;
    
    /**
     * Apenas admins podem excluir serviços
     */
    public function delete(User $user, Service $service): bool
    {
        if (!$this->owns($user, $service)) {
            return false;
        }
        
        // Regra adicional: apenas admins
        $membership = $user->memberships()
            ->where('business_id', $service->business_id)
            ->first();
            
        return $membership?->role?->slug === 'admin';
    }
}
```

### Policies Sem Multi-Tenancy

Para recursos globais (ex: `lookups`):

```php
class LookupPolicy
{
    // Não usa EnforcesTenantOwnership
    
    public function viewAny(User $user): bool
    {
        return true; // Lookups são globais
    }
    
    public function view(User $user, Lookup $lookup): bool
    {
        return true;
    }
    
    public function create(User $user): bool
    {
        // Apenas admins podem criar lookups
        return $user->isAdmin();
    }
}
```

## Registro de Policies

### AuthServiceProvider

Policies são registradas automaticamente por convenção:

```php
// app/Providers/AuthServiceProvider.php
protected $policies = [
    Service::class => ServicePolicy::class,
    User::class => UserPolicy::class,
    // ...
];
```

**Convenção:** `{Model}Policy` para `{Model}`

## Uso em Controllers

### Autorização Automática (Orion)

Orion aplica policies automaticamente:

```php
class ServiceController extends ResourceController
{
    protected $model = Service::class;
    // Policy é aplicada automaticamente
}
```

### Autorização Manual

```php
public function update(ServiceRequest $request, Service $service)
{
    $this->authorize('update', $service);
    
    // Lógica de atualização
}
```

### Autorização em Actions Customizadas

```php
public function sync(SyncServicesRequest $request)
{
    // Validar que usuário tem acesso ao business_id
    $businessId = $request->validated()['business_id'];
    $this->authorize('viewAny', Service::class);
    
    // Lógica de sync
}
```

## Casos Especiais

### 1. Users (Relacionamento Indireto)

Users não têm `business_id` direto. Validação via `memberships`:

```php
class UserPolicy
{
    use EnforcesTenantOwnership;
    
    // O trait já trata Users corretamente via memberships
}
```

### 2. Recursos Cross-Tenant

Sempre retornar `404` em vez de `403`:

```php
public function view(User $user, Service $service): bool
{
    if (!$this->owns($user, $service)) {
        abort(404); // Esconde existência do recurso
    }
    return true;
}
```

**Nota:** Na prática, o Controller já retorna 404 quando recurso não é encontrado pelo filtro de tenant.

## Boas Práticas

### 1. Sempre Usar EnforcesTenantOwnership para Recursos Tenant-Owned

✅ **Bom:**
```php
class ServicePolicy
{
    use EnforcesTenantOwnership;
}
```

❌ **Ruim:**
```php
class ServicePolicy
{
    // Implementar validação manual
    public function view(User $user, Service $service): bool
    {
        return $service->business_id === $user->currentBusinessId();
    }
}
```

### 2. Validar Ownership Antes de Regras Customizadas

✅ **Bom:**
```php
public function delete(User $user, Service $service): bool
{
    if (!$this->owns($user, $service)) {
        return false; // Valida ownership primeiro
    }
    
    // Regras adicionais
    return $user->isAdmin();
}
```

### 3. Usar Policies em Vez de Validação Manual

✅ **Bom:**
```php
$this->authorize('update', $service);
```

❌ **Ruim:**
```php
if ($service->business_id !== $businessId) {
    abort(403);
}
```

## Troubleshooting

### Problema: 403 em Recursos Próprios

**Causa:** `TenantContext` não retornando `business_id` correto ou Policy não usando trait

**Solução:**
1. Verificar se header `X-Business-Id` está sendo enviado
2. Verificar se Policy usa `EnforcesTenantOwnership`
3. Verificar se usuário tem membership no business

### Problema: Policy Não Aplicada

**Causa:** Policy não registrada ou nome incorreto

**Solução:**
1. Verificar registro em `AuthServiceProvider`
2. Verificar convenção de nomenclatura (`{Model}Policy`)

## Referências

- **EnforcesTenantOwnership**: `app/Policies/Concerns/EnforcesTenantOwnership.php`
- **Exemplos**: 
  - `app/Policies/ServicePolicy.php`
  - `app/Policies/UserPolicy.php`

---

**Última atualização**: 2025-01-XX
