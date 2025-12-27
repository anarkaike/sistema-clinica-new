---
title: Multi-Tenancy
subtitle: Isolamento de Dados e Contexto de Negócio
description: Estratégia de isolamento por tenant, TenantContext, TenantOwned e segurança.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Multi-Tenancy

# 🏢 Multi-Tenancy

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Estratégia de isolamento de dados por tenant (Business) e gerenciamento de contexto.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Models](models.md) • [Authorization](authorization.md) • [Controllers](controllers.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Arquitetura](#-arquitetura-multi-tenant) • [TenantContext](#-tenantcontext) • [Middleware](#-tenantrequestcontext-middleware) • [Filtros](#-resourcecontroller---filtro-automático) • [Traits](#-tenantowned-trait) • [Casos Especiais](#-casos-especiais) • [Segurança](#-segurança)

## 🔭 Visão Geral

O sistema implementa **multi-tenancy** usando o padrão de **shared database, isolated data**. Todos os dados são armazenados na mesma base de dados, mas isolados por `business_id` (tenant).

### Princípios

1.  **Isolamento total**: Cada tenant só acessa seus próprios dados
2.  **Filtro automático**: Controllers aplicam filtro automaticamente
3.  **Segurança em camadas**: Middleware + Controller + Policy + Model
4.  **Performance**: Índices compostos para queries eficientes

---

## 🏗️ Arquitetura Multi-Tenant

### Camadas de Isolamento

```mermaid
flowchart TD
    Req[Request] --> Middleware[Middleware: TenantRequestContext]
    Middleware --> Controller[Controller: ResourceController]
    Controller --> Policy[Policy: EnforcesTenantOwnership]
    Policy --> Model[Model: TenantOwned Trait]
    
    Middleware -- Extrai business_id --> Context[TenantContext]
    Controller -- Usa business_id --> Query[Eloquent Query]
    Policy -- Valida business_id --> Access[Access Control]
    Model -- Auto-preenche business_id --> DB[(Database)]
```

---

## 🧩 TenantContext

### O que é?

`TenantContext` é um service que encapsula a lógica de extração e validação do `business_id` atual.

### Uso

```php
use App\Services\TenantContext;

// Obter business_id da request atual
$ctx = TenantContext::fromRequest($request);
$businessId = $ctx->businessId(); // int|null
```

### Fontes de business_id (ordem de prioridade)

1.  **Header `X-Business-Id`** (mais comum em APIs)
2.  **Sessão** (`session('business_id')`)
3.  **Usuário autenticado** (via `memberships`)
4.  **Request input** (`$request->input('business_id')`)

### Implementação

```php
// app/Services/TenantContext.php
public static function fromRequest(Request $request): self
{
    // 1. Tenta header
    $businessId = $request->header('X-Business-Id');
    
    // 2. Tenta sessão
    if (!$businessId && $request->hasSession()) {
        $businessId = $request->session()->get('business_id');
    }
    
    // 3. Tenta usuário autenticado (primeira membership)
    if (!$businessId && $user = $request->user()) {
        $membership = $user->memberships()->first();
        $businessId = $membership?->business_id;
    }
    
    // 4. Tenta input
    if (!$businessId) {
        $businessId = $request->input('business_id');
    }
    
    return new self((int) $businessId ?: null);
}
```

---

## 🛡️ TenantRequestContext Middleware

### Propósito

O middleware `TenantRequestContext` é responsável por:

1.  Extrair `business_id` da request
2.  Configurar contexto de cache/sessão por tenant
3.  Adicionar headers de resposta
4.  Configurar contexto de log

### Funcionalidades

#### 1. Configuração de Cache Prefix

```php
if ($businessId) {
    Config::set('cache.prefix', 'business_' . $businessId);
}
```

Isola cache por tenant, evitando vazamento de dados.

#### 2. Configuração de Sessão

```php
if ($businessId && $request->hasSession()) {
    Config::set('session.cookie', 'sess_business_' . $businessId);
    $session->put('business_id', $businessId);
    
    // Cache de locale do business
    if (!$session->get('business_locale')) {
        $locale = DB::table('businesses')
            ->where('business_id', $businessId)
            ->value('locale');
        $session->put('business_locale', $locale);
    }
}
```

#### 3. Contexto de Log

```php
Log::withContext([
    'request_id' => $requestId,
    'tenant_id' => $businessId,
    'user_id' => optional($request->user())->id,
    'route' => $request->path(),
    'method' => $request->method(),
    'locale' => app()->getLocale(),
]);
```

#### 4. Headers de Resposta

```php
$response->header('X-Request-Id', $requestId);
$response->header('X-Locale', app()->getLocale());
```

---

## 🎮 ResourceController - Filtro Automático

### Como Funciona

O `ResourceController` aplica filtro automático de tenant em todas as queries:

```php
protected function buildFetchQueryBase(...): Builder
{
    $query = $this->queryBuilder->buildQuery(...);
    
    if (!$this->businessFilterEnabled()) {
        return $query; // Entidade global
    }
    
    $businessId = $this->businessIdFromContext($request);
    if (!$businessId) {
        return $query; // Sem tenant context
    }
    
    // Tenta usar scope forBusiness() se disponível
    if (method_exists($model, 'scopeForBusiness')) {
        return $query->forBusiness($businessId);
    }
    
    // Fallback: filtro direto por coluna
    return $query->where($table . '.business_id', $businessId);
}
```

### Desabilitando Filtro

Para entidades globais (ex: `lookups`, `roles`):

```php
class LookupController extends ResourceController
{
    protected function businessFilterEnabled(): bool
    {
        return false; // Lookups são globais
    }
}
```

---

## 🧬 TenantOwned Trait

### Propósito

O trait `TenantOwned` fornece:

1.  Auto-preenchimento de `business_id` no evento `creating`
2.  Scope `forBusiness()` para queries
3.  Cache de verificação de coluna

### Uso no Model

```php
use App\Models\Traits\TenantOwned;

class Service extends Model
{
    use TenantOwned;
    
    // Opcional: customizar coluna de tenant
    protected $tenantColumn = 'business_id'; // padrão
}
```

### Auto-preenchimento

Quando um modelo é criado, o trait automaticamente preenche `business_id`:

```php
// No evento creating
static::creating(function ($model) {
    $column = $model->getTenantColumn(); // 'business_id'
    
    if (empty($model->{$column})) {
        $ctx = TenantContext::fromRequest(request());
        $id = $ctx->businessId();
        if ($id) {
            $model->{$column} = $id;
        }
    }
});
```

### Scope forBusiness

```php
public function scopeForBusiness($query, int $businessId)
{
    $column = $this->getTenantColumn();
    $table = $this->getTable();
    
    return $query->where($table . '.' . $column, $businessId);
}
```

---

## ⚠️ Casos Especiais

### 1. Users (Relacionamento Indireto)

> 📚 **Documentação Completa**: Veja [Memberships](../database-patterns/memberships.md) para detalhes completos sobre o relacionamento users ↔ business.

Users **NÃO têm** `business_id` direto. O relacionamento é **EXCLUSIVAMENTE** via `memberships`:

```php
class User extends Model
{
    public function scopeForBusiness($query, int $businessId)
    {
        return $query->whereHas('memberships', function ($q) use ($businessId) {
            $q->where('business_id', $businessId);
        });
    }
}
```

❌ **ERRADO**: `User::where('business_id', $id)` - essa coluna não existe!
✅ **CORRETO**: `User::forBusiness($id)` - usa relacionamento memberships

### 2. Entidades Globais

Algumas entidades são globais e não têm `business_id`:

-   `lookups` - Catálogo global de valores
-   `roles` - Roles globais do sistema
-   `permissions` - Permissões globais

**Solução:** Desabilitar filtro no controller:

```php
protected function businessFilterEnabled(): bool
{
    return false;
}
```

### 3. Entidades Derivadas

Algumas entidades são derivadas de outras e não têm `business_id` direto:

-   `user_patients` - Relaciona `users` (que tem `memberships`)
-   `professional_services` - Relaciona `users` e `services`

**Solução:** Usar scope customizado que filtra via relacionamento:

```php
public function scopeForBusiness($query, int $businessId)
{
    return $query->whereHas('user.memberships', function ($q) use ($businessId) {
        $q->where('business_id', $businessId);
    });
}
```

---

## 🔒 Policies Multi-Tenant

### EnforcesTenantOwnership Trait

Trait usado em Policies para validar ownership:

```php
use App\Policies\Concerns\EnforcesTenantOwnership;

class ServicePolicy
{
    use EnforcesTenantOwnership;
}
```

### Como Funciona

O trait valida automaticamente que o recurso pertence ao tenant atual:

```php
public function view(User $user, Service $service): bool
{
    return $this->enforceTenantOwnership($user, $service);
}

protected function enforceTenantOwnership(User $user, Model $model): bool
{
    $ctx = TenantContext::fromRequest(request());
    $businessId = $ctx->businessId();
    
    if (!$businessId) {
        return false;
    }
    
    // Verifica se modelo tem business_id
    $tenantColumn = $this->getTenantColumn($model);
    if ($tenantColumn && $model->{$tenantColumn} === $businessId) {
        return true;
    }
    
    // Para users, verifica via memberships
    if ($model instanceof User) {
        return $model->memberships()
            ->where('business_id', $businessId)
            ->exists();
    }
    
    return false;
}
```

---

## 🗄️ Banco de Dados

### Estrutura de Tabelas

#### Tabelas Tenant-Owned

Tabelas que têm `business_id`:

```sql
CREATE TABLE services (
    service_id BIGINT PRIMARY KEY,
    business_id BIGINT NOT NULL,
    -- outros campos
    INDEX idx_business_id (business_id),
    INDEX idx_business_updated (business_id, updated_at)
);
```

#### Índices Recomendados

```sql
-- Índice simples para filtros por tenant
CREATE INDEX idx_business_id ON services(business_id);

-- Índice composto para queries com ordenação
CREATE INDEX idx_business_updated ON services(business_id, updated_at);

-- Índice composto para sync delta
CREATE INDEX idx_business_deleted ON services(business_id, deleted_at);
```

### Tabelas Globais

Tabelas sem `business_id`:

-   `lookups` - Catálogo global
-   `roles` - Roles globais
-   `permissions` - Permissões globais

---

## 🔐 Segurança

### Camadas de Proteção

1.  **Middleware**: Extrai e valida `business_id`
2.  **Controller**: Aplica filtro automático na query
3.  **Policy**: Valida ownership antes de operações
4.  **Model**: Auto-preenche `business_id` no creating

### Prevenção de Vazamento de Dados

#### ✅ Bom: Filtro Automático

```php
// Controller aplica filtro automaticamente
$services = Service::query()->forBusiness($businessId)->get();
```

#### ❌ Ruim: Query Sem Filtro

```php
// Perigoso: pode vazar dados de outros tenants
$services = Service::all(); // SEMPRE use scope ou filtro
```

### Validação Cross-Tenant

Sempre retornar `404` (não encontrado) em vez de `403` (proibido) para recursos de outro tenant:

```php
// ✅ Bom: 404 esconde existência do recurso
if ($service->business_id !== $businessId) {
    abort(404);
}

// ❌ Ruim: 403 revela que recurso existe
if ($service->business_id !== $businessId) {
    abort(403); // Revela existência
}
```

---

## ✅ Boas Práticas

### 1. Sempre Use Scopes para Queries

✅ **Bom:**
```php
Service::forBusiness($businessId)->get();
```

❌ **Ruim:**
```php
Service::where('business_id', $businessId)->get(); // Não reutilizável
```

### 2. Valide business_id em Requests

✅ **Bom:**
```php
public function commonRules(): array
{
    return [
        'business_id' => 'required|integer|exists:businesses,business_id',
        // outros campos
    ];
}
```

### 3. Use Policies para Autorização

✅ **Bom:**
```php
$this->authorize('view', $service); // Policy valida tenant
```

❌ **Ruim:**
```php
if ($service->business_id !== $businessId) { // Validação manual
    abort(403);
}
```

### 4. Cache Isolado por Tenant

✅ **Bom:**
```php
// Middleware configura prefix automático
Cache::remember("key", 3600, fn() => ...); // Prefix: business_1_key
```

### 5. Logs com Contexto de Tenant

✅ **Bom:**
```php
Log::info('Service created', [
    'service_id' => $service->id,
    'tenant_id' => $businessId, // Sempre incluir
]);
```

---

## 🔧 Troubleshooting

### Problema: Filtro Multi-Tenant Não Funciona

**Causa:** Model não tem scope `forBusiness()` nem coluna `business_id`

**Solução:**
1.  Adicionar trait `TenantOwned` ao Model, OU
2.  Implementar scope `forBusiness()` manualmente, OU
3.  Adicionar coluna `business_id` na tabela

### Problema: Dados de Outro Tenant Aparecem

**Causa:** Query sem filtro de tenant

**Solução:**
-   Sempre usar scope `forBusiness()` ou filtro direto
-   Verificar se `businessFilterEnabled()` retorna `true`

### Problema: 403 em Recurso Próprio

**Causa:** Policy não valida corretamente

**Solução:**
-   Verificar se Policy usa `EnforcesTenantOwnership`
-   Verificar se `TenantContext` está retornando `business_id` correto

### Problema: business_id Não Preenchido no Create

**Causa:** Trait `TenantOwned` não aplicado ou `TenantContext` sem `business_id`

**Solução:**
-   Adicionar trait `TenantOwned` ao Model
-   Verificar se header `X-Business-Id` está sendo enviado
-   Verificar se middleware `TenantRequestContext` está aplicado

---

## 📚 Referências

-   **TenantContext**: `app/Services/TenantContext.php`
-   **TenantRequestContext**: `app/Http/Middleware/TenantRequestContext.php`
-   **TenantOwned**: `app/Models/Traits/TenantOwned.php`
-   **EnforcesTenantOwnership**: `app/Policies/Concerns/EnforcesTenantOwnership.php`
-   **ResourceController**: `app/Http/Controllers/Api/ResourceController.php`
