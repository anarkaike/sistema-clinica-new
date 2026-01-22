---
title: Padrões de Controllers
subtitle: ResourceController, Orion e API REST
description: Documentação detalhada sobre a implementação de controllers usando Laravel Orion e padrões REST.
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](./README.md) > Controllers

# 🎮 Padrões de Controllers

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Guia definitivo para implementação de controllers RESTful com Laravel Orion e ResourceController.**

> � **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Multi-Tenancy](./multi-tenancy.md) • [Sync Endpoints](./sync-endpoints.md) • [Resources](./resources.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Arquitetura](#-arquitetura) • [ResourceController](#-resourcecontroller-base) • [Exemplos](#-exemplos-completos)

## 📂 Visão Geral

Todos os controllers de API que **representam entidades** herdam de `ResourceController`, que por sua vez estende `Orion\Http\Controllers\Controller`. Este padrão fornece:

-   **Filtro automático multi-tenant** por `business_id`
-   **Scaffolding completo** via Laravel Orion (CRUD automático)
-   **Cache de verificação de colunas** para performance
-   **Escopo automático** quando disponível no Model

## 🏗️ Arquitetura

```mermaid
graph TD
    A[ResourceController] -->|Extends| B[Orion\Http\Controllers\Controller]
    B -->|Extends| C[Illuminate\Routing\Controller]
    D[ServiceController] -->|Extends| A
    E[UserController] -->|Extends| A
```

## 🛠️ ResourceController Base

### Propósito

O `ResourceController` é a classe base que controllers de API **baseados em entidade** devem herdar. Ele fornece:

1.  **Filtro automático por tenant** (`business_id`)
2.  **Cache de verificação de colunas** para evitar queries repetidas ao Schema
3.  **Resolução automática de escopo** `forBusiness()` quando disponível
4.  **Fallback inteligente** para filtro direto por coluna

### Métodos Protegidos Principais

#### `buildFetchQueryBase()`

Método que constrói a query base aplicando filtros de tenant automaticamente:

```php
protected function buildFetchQueryBase(
    \Orion\Http\Requests\Request $request, 
    array $requestedRelations
): Builder
```

**Fluxo de execução:**

1.  Constrói query base via Orion
2.  Verifica se filtro de tenant está habilitado (`businessFilterEnabled()`)
3.  Obtém `business_id` do contexto (`TenantContext`)
4.  Tenta usar scope `forBusiness()` se disponível no Model
5.  Fallback para filtro direto por coluna `business_id`

#### `businessFilterEnabled(): bool`

Retorna `true` por padrão. Override para desabilitar filtro de tenant (ex: `LookupController`):

```php
protected function businessFilterEnabled(): bool
{
    return false; // Desabilita filtro multi-tenant
}
```

#### `businessScopeMethod(): ?string`

Retorna o nome do método de escopo a ser usado. Padrão: `'forBusiness'`.

#### `businessColumnCandidates(): array`

Array de colunas candidatas para filtro direto. Padrão: `['business_id', 'created_by_business_id']`.

#### `tableHasColumnCached(string $table, string $column): bool`

Verifica se uma tabela tem uma coluna, usando cache estático para evitar queries repetidas ao Schema.

## 🧭 Exceções Permitidas

Controllers focados em **processos de negócio** ou **integrações** que não representam uma entidade persistida podem **não** herdar de `ResourceController`. Nesses casos, priorize:

- Fluxos transacionais ou orquestrações de domínio.
- Endpoints utilitários (ex: logs, webhooks, integrações externas).
- Recursos que não possuem tabela própria.

Exemplo típico: `ChangelogController`, que não possui entidade dedicada em banco.

## 🚀 Criando um Controller

### Exemplo Básico

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\ServiceRequest;
use App\Models\Service;

class ServiceController extends ResourceController
{
    protected $model = Service::class;
    protected $request = ServiceRequest::class;
}
```

Isso já fornece CRUD completo via Orion:
-   `GET /api/v1/services` - Listagem
-   `GET /api/v1/services/{id}` - Detalhes
-   `POST /api/v1/services` - Criar
-   `PUT /api/v1/services/{id}` - Atualizar
-   `PATCH /api/v1/services/{id}` - Atualização parcial
-   `DELETE /api/v1/services/{id}` - Excluir

### Customizando Filtros e Busca

#### Busca (Search)

```php
public function searchableBy(): array
{
    return ['name', 'description'];
}
```

Orion automaticamente aplica busca `LIKE` nos campos especificados quando o parâmetro `search` é enviado.

#### Filtros (Filters)

```php
public function filterableBy(): array
{
    return [
        'service_id',
        'name',
        'business_id',
        'created_at',
        'updated_at',
    ];
}
```

Permite filtrar por esses campos via query string: `/api/v1/services?filter[name]=valor`

#### Ordenação (Sorting)

```php
public function sortableBy(): array
{
    return ['name', 'created_at', 'price'];
}
```

Permite ordenar via query string: `/api/v1/services?sort=name,-created_at`

#### Escopos Expostos

```php
public function exposedScopes(): array
{
    return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
}
```

Expõe scopes do Model para uso via query string: `/api/v1/services?scope[changedSince]=2024-01-01`

### Override de Query Base

Para adicionar lógica customizada à query base:

```php
protected function buildFetchQueryBase(
    \Orion\Http\Requests\Request $request, 
    array $requestedRelations
): Builder
{
    $query = parent::buildFetchQueryBase($request, $requestedRelations);
    $term = $request->get('search');
    
    // Adiciona busca customizada usando scope do Model
    return $query->search($term);
}
```

### Desabilitando Filtro Multi-Tenant

Para entidades globais (ex: `lookups`, `roles`):

```php
class LookupController extends ResourceController
{
    protected $model = Lookup::class;
    protected $request = LookupRequest::class;
    
    protected function businessFilterEnabled(): bool
    {
        return false; // Lookups são globais
    }
}
```

### Entidades com Relacionamento Indireto

> � **Relacionamento**: Veja [Memberships](../database-patterns/memberships.md) para detalhes sobre users ↔ business.

Para entidades que não têm `business_id` direto mas são relacionadas via outra tabela (ex: `users` via `memberships`):

```php
class UserController extends ResourceController
{
    protected $model = User::class;
    protected $request = UserRequest::class;
    
    // O Model User já tem scope forBusiness() que usa memberships
    // Não precisa override de businessFilterEnabled()
    
    public function filterableBy(): array
    {
        return [
            'id',
            'name',
            'email',
            'memberships.business_id', // Permite filtrar por business via relacionamento
        ];
    }
}
```

## 🌌 Laravel Orion

### O que é Orion?

[Laravel Orion](https://tailflow.github.io/laravel-orion-docs/) é um pacote que fornece scaffolding automático de APIs RESTful baseado em Models Eloquent.

### Recursos Utilizados

1.  **CRUD Automático**: Cria endpoints RESTful automaticamente
2.  **Filtros e Busca**: Sistema de filtros e busca integrado
3.  **Relacionamentos**: Suporte a eager loading via `include`
4.  **Paginação**: Paginação automática
5.  **Validação**: Integração com Form Requests

### Convenções Orion

#### Rotas Automáticas

Orion cria rotas automaticamente baseado no nome do controller:

-   `ServiceController` → `/api/v1/services`
-   `UserController` → `/api/v1/users`

#### Query Parameters Suportados

-   `search` - Busca textual
-   `filter[field]=value` - Filtros por campo
-   `sort=field,-field2` - Ordenação (prefixo `-` para DESC)
-   `include=relation1,relation2` - Eager loading
-   `page=1` - Paginação
-   `limit=20` - Limite de resultados

#### Exemplo de Request

```
GET /api/v1/services?search=massagem&filter[is_active]=true&sort=name&page=1&limit=20
```

### Configuração Orion

Orion é configurado em `routes/api.php`:

```php
use Orion\Facades\Orion;

Route::prefix('v1')
    ->middleware(['auth:sanctum', 'throttle:api'])
    ->group(function () {
        Orion::resource('services', ServiceController::class);
    });
```

## ✅ Padrões e Boas Práticas

### 1. Sempre Herdar de ResourceController

✅ **Bom:**
```php
class ServiceController extends ResourceController
```

❌ **Ruim:**
```php
class ServiceController extends Controller // Perde filtro multi-tenant
```

### 2. Definir Model e Request

Sempre defina `$model` e `$request`:

```php
protected $model = Service::class;
protected $request = ServiceRequest::class;
```

### 3. Usar Scopes do Model para Busca Customizada

✅ **Bom:**
```php
// No Model
public function scopeSearch($query, ?string $term) { ... }

// No Controller
protected function buildFetchQueryBase(...) {
    $query = parent::buildFetchQueryBase(...);
    return $query->search($request->get('search'));
}
```

❌ **Ruim:**
```php
// Lógica de busca diretamente no controller
protected function buildFetchQueryBase(...) {
    $query = parent::buildFetchQueryBase(...);
    $term = $request->get('search');
    return $query->where('name', 'LIKE', "%{$term}%"); // Não reutilizável
}
```

### 4. Documentar Campos Filtáveis e Buscáveis

Sempre documente quais campos são filtáveis/buscáveis:

```php
/**
 * Campos que podem ser usados em busca textual
 */
public function searchableBy(): array
{
    return ['name', 'description'];
}

/**
 * Campos que podem ser usados em filtros
 */
public function filterableBy(): array
{
    return ['service_id', 'business_id', 'is_active'];
}
```

### 5. Desabilitar Filtro Multi-Tenant Apenas Quando Necessário

✅ **Bom:**
```php
// Lookups são globais
protected function businessFilterEnabled(): bool
{
    return false;
}
```

❌ **Ruim:**
```php
// Desabilitar sem motivo
protected function businessFilterEnabled(): bool
{
    return false; // Perde segurança multi-tenant
}
```

## 🔌 Endpoints Customizados

### Adicionando Endpoints Além do CRUD

Para adicionar endpoints customizados além do CRUD padrão do Orion:

```php
class ServiceController extends ResourceController
{
    // ... código existente ...
    
    /**
     * Endpoint customizado de sincronização
     */
    public function sync(SyncServicesRequest $request)
    {
        // Implementação customizada
    }
}
```

Registre a rota manualmente em `routes/api.php`:

```php
Route::get('services/sync', [ServiceController::class, 'sync']);
```

## 🔧 Troubleshooting

### Problema: Filtro Multi-Tenant Não Funciona

**Causa:** Model não tem scope `forBusiness()` nem coluna `business_id`

**Solução:** 
1.  Adicionar scope `forBusiness()` no Model, OU
2.  Adicionar coluna `business_id` na tabela

### Problema: Entidade Global Retornando 404

**Causa:** Filtro multi-tenant habilitado para entidade global

**Solução:** Override `businessFilterEnabled()` retornando `false`

### Problema: Busca Não Funciona

**Causa:** Campos não definidos em `searchableBy()`

**Solução:** Adicionar campos ao array `searchableBy()`

### Problema: Filtros Não Funcionam

**Causa:** Campos não definidos em `filterableBy()`

**Solução:** Adicionar campos ao array `filterableBy()`

## 📝 Exemplos Completos

### Controller Simples (Service)

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Http\Requests\ServiceRequest;
use App\Http\Requests\SyncServicesRequest;
use App\Models\Service;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;

class ServiceController extends ResourceController
{
    use SyncableController;
    
    protected $model = Service::class;
    protected $request = ServiceRequest::class;
    
    public function searchableBy(): array
    {
        return ['name', 'description'];
    }
    
    protected function buildFetchQueryBase(
        \Orion\Http\Requests\Request $request, 
        array $requestedRelations
    ): Builder {
        $query = parent::buildFetchQueryBase($request, $requestedRelations);
        $term = $request->get('search');
        
        return $query->search($term);
    }
    
    public function filterableBy(): array
    {
        return [
            'service_id',
            'name',
            'business_id',
            'is_active',
            'created_at',
            'updated_at',
        ];
    }
    
    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted'];
    }
    
    public function sync(SyncServicesRequest $request)
    {
        $validated = $request->validated();
        $businessId = (int) ($validated['business_id'] ?? 0);
        $updatedSince = $validated['updated_since'] ?? null;
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = isset($validated['exclude_ids']) && is_array($validated['exclude_ids']) 
            ? array_map('intval', $validated['exclude_ids']) 
            : [];
        
        return $this->performSync(
            Service::class,
            $businessId,
            $since,
            $excludeIds,
            ['services.service_id as id', 'services.deleted_at'],
            \App\Http\Resources\ServiceResource::class
        );
    }
}
```

### Controller Global (Lookup)

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\LookupRequest;
use App\Models\Lookup;

class LookupController extends ResourceController
{
    protected $model = Lookup::class;
    protected $request = LookupRequest::class;
    
    /**
     * Lookups são globais, não filtrados por tenant
     */
    protected function businessFilterEnabled(): bool
    {
        return false;
    }
    
    public function filterableBy(): array
    {
        return ['lookup_id', 'type', 'value', 'is_active'];
    }
}
```

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Customizar lógicas de negócio complexas dentro do fluxo padrão do Orion.
> **Solução**: Uso dos hooks do Orion (`performStore`, `performUpdate`) para injetar lógica de Service Layer antes ou depois da persistência.

## 🤝 Orion vs Repositories

Uma dúvida comum é: *"Se usamos Orion, ainda precisamos de Repositories?"*

**Resposta**: Sim, mas com papéis diferentes.

1.  **CRUD Simples (90% dos casos)**: O Orion resolve sozinho via Eloquent. Não precisamos injetar Repository para fazer um `User::create()`.
2.  **Lógica de Negócio Complexa**: Quando a criação envolve múltiplos passos, validações externas ou side-effects (ex: criar usuário + enviar email + integrar com API externa), **NÃO** colocamos isso no Controller.
    *   Injetamos o `Service` ou `Repository` no Controller.
    *   Chamamos o Service dentro do hook `performStore` do Orion.

```php
protected function performStore(User $user, array $data, string $pivotJson): void
{
    // ❌ Errado: Lógica complexa solta no controller
    // Mail::to($user)->send(...);
    // Payment::create(...);

    // ✅ Certo: Delega para o Service/Repository
    $this->userService->registerUser($user, $data);
}
```

## 📚 Referências

-   **ResourceController**: `app/Http/Controllers/Api/ResourceController.php`
-   **Orion Documentation**: https://tailflow.github.io/laravel-orion-docs/
-   **Exemplos**: 
    -   `app/Http/Controllers/Api/ServiceController.php`
    -   `app/Http/Controllers/Api/UserController.php`
    -   `app/Http/Controllers/Api/LookupController.php`
