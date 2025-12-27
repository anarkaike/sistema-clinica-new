---
title: Padrões de Models
subtitle: Traits, Scopes e Eloquent
description: Diretrizes para implementação de Models Eloquent, Traits e Scopes.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Models

# 🧱 Padrões de Models

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Diretrizes para implementação de Models Eloquent, uso de Traits (TenantOwned, SyncScopes) e Soft Deletes.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Multi-Tenancy](multi-tenancy.md) • [Controllers](controllers.md) • [Database Patterns](../database-patterns/README.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Traits](#-traits-disponíveis) • [Padrões](#-padrões-de-models) • [Soft Deletes](#-soft-deletes)


## Visão Geral

Os Models do sistema usam **traits** e **concerns** para compartilhar funcionalidades comuns, evitando duplicação de código e garantindo consistência.

## Traits Disponíveis

### 1. TenantOwned

**Arquivo:** `app/Models/Traits/TenantOwned.php`

**Propósito:** Fornece funcionalidades relacionadas a multi-tenancy.

#### Funcionalidades

1. **Auto-preenchimento de `business_id`** no evento `creating`
2. **Scope `forBusiness()`** para filtrar por tenant
3. **Cache de verificação de coluna** para performance

#### Uso

```php
use App\Models\Traits\TenantOwned;

class Service extends Model
{
    use TenantOwned;
    
    // Opcional: customizar coluna de tenant
    protected $tenantColumn = 'business_id'; // padrão
}
```

#### Métodos

##### `getTenantColumn(): string`

Retorna o nome da coluna de tenant. Padrão: `'business_id'`.

##### `scopeForBusiness($query, int $businessId)`

Scope para filtrar por tenant:

```php
Service::forBusiness(1)->get();
```

#### Auto-preenchimento

Quando um modelo é criado, o trait automaticamente preenche `business_id`:

```php
$service = Service::create(['name' => 'Serviço']);
// business_id é preenchido automaticamente do TenantContext
```

**Comportamento:**

1. Verifica se coluna existe (com cache)
2. Se `business_id` já está preenchido, não altera
3. Obtém `business_id` do `TenantContext`
4. Preenche automaticamente

### 2. SyncScopes

**Arquivo:** `app/Models/Concerns/SyncScopes.php`

**Propósito:** Fornece scopes para sincronização incremental (delta sync).

#### Funcionalidades

1. **`scopeChangedSince($since)`** - Filtra registros modificados desde uma data
2. **`scopeExcludeIds($ids)`** - Exclui IDs específicos
3. **`scopeOnlyDeleted()`** - Apenas registros soft deleted

#### Uso

```php
use App\Models\Concerns\SyncScopes;

class Service extends Model
{
    use SyncScopes;
}
```

#### Métodos

##### `scopeChangedSince($query, $since)`

Filtra registros com `updated_at >= $since`:

```php
Service::changedSince('2024-01-01 00:00:00')->get();
```

**Uso:** Sync delta para buscar apenas registros modificados.

##### `scopeExcludeIds($query, array $ids)`

Exclui IDs específicos da query:

```php
Service::excludeIds([1, 2, 3])->get();
```

**Uso:** Sync delta para excluir registros já conhecidos pelo cliente.

##### `scopeOnlyDeleted($query)`

Retorna apenas registros soft deleted:

```php
Service::onlyDeleted()->get();
```

**Uso:** Sync delta para buscar registros deletados.

#### Exemplo de Uso Combinado

```php
// Buscar serviços modificados desde uma data, excluindo alguns IDs
Service::forBusiness(1)
    ->changedSince('2024-01-01 00:00:00')
    ->excludeIds([1, 2, 3])
    ->get();

// Buscar serviços deletados
Service::forBusiness(1)
    ->onlyDeleted()
    ->changedSince('2024-01-01 00:00:00')
    ->get();
```

## Padrões de Models

### Estrutura Básica

```php
<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use HasFactory;
    use SoftDeletes;
    use SyncScopes;
    use TenantOwned;
    
    protected $table = 'services';
    protected $primaryKey = 'service_id';
    
    protected $fillable = [
        'business_id',
        'name',
        'description',
        // ...
    ];
    
    protected $casts = [
        'price' => 'decimal:2',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];
    
    // Relacionamentos
    public function business()
    {
        return $this->belongsTo(Business::class, 'business_id', 'business_id');
    }
    
    // Scopes customizados
    public function scopeSearch($query, ?string $term)
    {
        if (empty(trim($term))) {
            return $query;
        }
        
        $pattern = "%{$term}%";
        return $query->where(function ($q) use ($pattern) {
            $q->whereRaw('services.name ILIKE ?', [$pattern])
              ->orWhereRaw('services.description ILIKE ?', [$pattern]);
        });
    }
    
    // Route key name para binding
    public function getRouteKeyName(): string
    {
        return 'service_id';
    }
}
```

### Convenções

#### Primary Key

Se a primary key não é `id`, defina:

```php
protected $primaryKey = 'service_id';
public $incrementing = true;
protected $keyType = 'int';
```

#### Route Key Name

Para binding de rotas com chave não padrão:

```php
public function getRouteKeyName(): string
{
    return 'service_id';
}
```

#### Scopes de Busca

Sempre criar scope `search()` para busca textual:

```php
public function scopeSearch($query, ?string $term)
{
    $t = trim((string) $term);
    if ($t === '') {
        return $query;
    }
    $pattern = "%{$t}%";
    
    return $query->where(function ($q) use ($pattern) {
        $q->whereRaw('services.name ILIKE ?', [$pattern])
          ->orWhereRaw('services.description ILIKE ?', [$pattern]);
    });
}
```

**Nota:** Use `ILIKE` para PostgreSQL (case-insensitive) ou `LIKE` para outros drivers.

## Casos Especiais

### 1. Users (Sem business_id Direto) ⚠️ CRÍTICO

> 📚 **Documentação Completa**: Veja [Memberships](../padroes-database/memberships.md) para detalhes completos sobre o relacionamento users ↔ business.

Users **NÃO têm** `business_id` direto. Relacionamento **EXCLUSIVAMENTE** via `memberships`:

```php
class User extends Model
{
    use SyncScopes; // Não usa TenantOwned (users não tem business_id)
    
    public function scopeForBusiness($query, int $businessId)
    {
        return $query->whereHas('memberships', function ($q) use ($businessId) {
            $q->where('business_id', $businessId);
        });
    }
}
```

**❌ ERRADO**: `User::where('business_id', $id)` - essa coluna não existe!
**✅ CORRETO**: `User::forBusiness($id)` - usa relacionamento memberships

### 2. Entidades Globais

Entidades sem `business_id` (ex: `lookups`, `roles`):

```php
class Lookup extends Model
{
    // Não usa TenantOwned nem SyncScopes
    // Não tem scope forBusiness()
}
```

### 3. Entidades com Traduções

Models com traduções usam `HasTranslations`:

```php
use LaravelLang\Models\HasTranslations;

class Service extends Model
{
    use HasTranslations;
    
    public $translatable = ['name', 'description'];
}
```

## Boas Práticas

### 1. Sempre Usar Traits Quando Aplicável

✅ **Bom:**
```php
use TenantOwned;
use SyncScopes;
```

❌ **Ruim:**
```php
// Implementar manualmente funcionalidades dos traits
public function scopeForBusiness($query, int $businessId) {
    // Código duplicado
}
```

### 2. Usar Scopes para Queries Reutilizáveis

✅ **Bom:**
```php
Service::forBusiness(1)->search('massagem')->get();
```

❌ **Ruim:**
```php
Service::where('business_id', 1)
    ->where('name', 'LIKE', '%massagem%')
    ->get(); // Não reutilizável
```

### 3. Cache de Verificação de Coluna

Os traits usam cache estático para evitar queries repetidas ao Schema:

```php
// Cache automático em TenantOwned
protected static array $tenantColumnCache = [];
```

### 4. Scopes Devem Ser Idempotentes

✅ **Bom:**
```php
public function scopeSearch($query, ?string $term)
{
    if (empty(trim($term))) {
        return $query; // Retorna query inalterada
    }
    // Aplica filtro
}
```

❌ **Ruim:**
```php
public function scopeSearch($query, ?string $term)
{
    // Sempre aplica filtro, mesmo se term vazio
    return $query->where('name', 'LIKE', "%{$term}%");
}
```

## Troubleshooting

### Problema: business_id Não Preenchido

**Causa:** Trait `TenantOwned` não aplicado ou `TenantContext` sem `business_id`

**Solução:**
1. Adicionar `use TenantOwned;`
2. Verificar se header `X-Business-Id` está sendo enviado
3. Verificar se middleware `TenantRequestContext` está aplicado

### Problema: Scope Não Funciona

**Causa:** Nome do scope incorreto ou método não existe

**Solução:**
- Scope deve começar com `scope` (ex: `scopeForBusiness`)
- Verificar se trait está aplicado
- Verificar se método existe no Model

### Problema: Sync Scopes Não Funcionam

**Causa:** Trait `SyncScopes` não aplicado

**Solução:**
```php
use App\Models\Concerns\SyncScopes;
```

## Soft Deletes

### Estratégia de Uso

O sistema usa **Soft Deletes** extensivamente para permitir recuperação de dados e manter histórico.

#### Quando Usar Soft Deletes

✅ **Usar Soft Deletes quando:**
- Dados podem precisar ser recuperados
- Histórico é importante (auditoria)
- Relacionamentos devem ser preservados
- Dados são referenciados por outras entidades

❌ **Não usar Soft Deletes quando:**
- Dados temporários (cache, sessões)
- Dados de sistema (migrations, jobs)
- Performance crítica e dados não são recuperáveis

#### Implementação

```php
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use SoftDeletes;
    
    protected $casts = [
        'deleted_at' => 'datetime',
    ];
}
```

#### Impacto em Relacionamentos

**Com Soft Deletes:**
```php
// Inclui registros deletados
$service->saleItems()->withTrashed()->get();

// Apenas deletados
$service->saleItems()->onlyTrashed()->get();

// Exclui deletados (padrão)
$service->saleItems()->get();
```

**Relacionamentos Automáticos:**
- `hasMany`, `belongsTo`, etc. automaticamente excluem soft deleted por padrão
- Use `withTrashed()` para incluir deletados
- Use `onlyTrashed()` para apenas deletados

#### Performance e Índices

**Índices Recomendados:**
```php
// Migration
$table->index(['business_id', 'deleted_at']);
$table->index(['business_id', 'updated_at', 'deleted_at']);
```

**Queries Otimizadas:**
```php
// Buscar apenas ativos (deleted_at IS NULL)
Service::whereNull('deleted_at')->get();

// Buscar deletados
Service::onlyTrashed()->get();

// Buscar todos (incluindo deletados)
Service::withTrashed()->get();
```

#### Sync de Exclusões (Tombstones)

Para sincronização incremental, use `onlyDeleted()` scope:

```php
// Buscar registros deletados desde uma data
Service::onlyDeleted()
    ->where('deleted_at', '>=', $since)
    ->get();
```

**Formato de Resposta:**
```json
{
  "changed": [...],
  "deleted": [
    {
      "id": 123,
      "deleted_at": "2024-01-15T10:30:00Z"
    }
  ],
  "serverTime": "2024-01-15T10:35:00Z"
}
```

#### Quando Usar Soft Delete vs Hard Delete

**Soft Delete (Recomendado):**
- Entidades de negócio (Services, Appointments, Sales)
- Dados que podem ser recuperados
- Dados com relacionamentos importantes

**Hard Delete:**
- Dados temporários (Cache, Sessions)
- Dados de sistema (Migrations, Jobs)
- Quando performance é crítica

#### Restaurar Registros

```php
// Restaurar um registro
$service->restore();

// Restaurar relacionamentos
$service->restore();
$service->saleItems()->restore();

// Forçar exclusão permanente
$service->forceDelete();
```

#### Boas Práticas

1. **Sempre incluir `deleted_at` no cast:**
```php
protected $casts = [
    'deleted_at' => 'datetime',
];
```

2. **Usar índices compostos:**
```php
$table->index(['business_id', 'deleted_at']);
```

3. **Verificar soft deleted em relacionamentos:**
```php
// Se relacionamento pode ter registros deletados
$service->saleItems()->withTrashed()->get();
```

4. **Limpar registros antigos periodicamente:**
```php
// Manter apenas últimos 90 dias de soft deletes
Service::onlyTrashed()
    ->where('deleted_at', '<', now()->subDays(90))
    ->forceDelete();
```

## Referências

- **TenantOwned**: `app/Models/Traits/TenantOwned.php`
- **SyncScopes**: `app/Models/Concerns/SyncScopes.php`
- **Exemplos**: 
  - `app/Models/Service.php`
  - `app/Models/User.php`
- **Documentação Laravel**: [Soft Deletes](https://laravel.com/docs/12.x/eloquent#soft-deleting)

---

**Última atualização**: 2025-01-XX
