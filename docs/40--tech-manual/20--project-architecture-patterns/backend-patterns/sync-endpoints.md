---
title: Sync Endpoints
subtitle: Sincronização Incremental e Delta Sync
description: Protocolo de sincronização incremental para clientes offline-first.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Sync Endpoints

# 🔄 Sync Endpoints

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Protocolo de sincronização incremental (Delta Sync) para otimização de tráfego e suporte a offline-first.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Models](models.md) • [Controllers](controllers.md) • [Guia de Adição de Entidades](../../40--entities/00--getting-started.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Conceito](#-conceito) • [SyncableController](#-syncablecontroller-trait) • [Protocolo](#-como-funciona) • [Exemplo](#-exemplo-prático) • [Boas Práticas](#-boas-práticas)

## 🔭 Visão Geral

O sistema implementa **sincronização incremental (delta sync)** para permitir que clientes sincronizem apenas dados modificados desde a última sincronização, reduzindo drasticamente o tráfego de rede e melhorando a performance, especialmente em dispositivos móveis.

---

## 💡 Conceito

Em vez de buscar todos os dados sempre (Full Sync), o cliente:

1.  Envia `updated_since` (timestamp da última sync).
2.  Backend retorna apenas registros modificados desde então.
3.  Backend também retorna registros deletados (tombstones) para que o cliente possa removê-los localmente.
4.  Cliente atualiza apenas o que mudou em seu banco local (IndexedDB/SQLite).

---

## 🧬 SyncableController Trait

### Propósito

O trait `SyncableController` fornece o método padronizado `performSync()` para criar endpoints de sincronização com o mínimo de código boilerplate.

### Uso

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Concerns\SyncableController;
use App\Models\Service;

class ServiceController extends ResourceController
{
    use SyncableController;
    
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
            ServiceResource::class
        );
    }
}
```

### Método performSync()

```php
protected function performSync(
    string $modelClass,
    int $businessId,
    $since,
    array $excludeIds,
    array $deletedSelect,
    ?string $resourceClass = null
)
```

**Parâmetros:**

1.  **`$modelClass`**: Classe do Model (ex: `Service::class`)
2.  **`$businessId`**: ID do tenant
3.  **`$since`**: Carbon instance ou null (timestamp da última sync)
4.  **`$excludeIds`**: Array de IDs a excluir (já conhecidos pelo cliente)
5.  **`$deletedSelect`**: Array de colunas para query de deletados (ex: `['services.service_id as id', 'services.deleted_at']`)
6.  **`$resourceClass`**: Classe Resource opcional para serialização

**Retorno:**

```json
{
  "changed": [...],      // Registros modificados
  "deleted": [...],      // Registros deletados (tombstones)
  "serverTime": "2024-01-01T00:00:00Z"
}
```

---

## ⚙️ Como Funciona

### 1. Query de Registros Modificados

```php
$changedQuery = $modelClass::query()
    ->forBusiness($businessId)        // Filtro de tenant
    ->changedSince($since)             // Apenas modificados desde $since
    ->excludeIds($excludeIds);         // Exclui IDs já conhecidos
```

### 2. Query de Registros Deletados

```php
$deletedQuery = $modelClass::query()
    ->select($deletedSelect)          // Apenas id e deleted_at
    ->forBusiness($businessId)
    ->onlyDeleted()                    // Apenas soft deleted
    ->when($since, function ($q) use ($modelClass, $since) {
        $table = (new $modelClass)->getTable();
        $q->where($table . '.deleted_at', '>=', $since);
    });
```

### 3. Serialização

```php
$changed = $resourceClass
    ? $resourceClass::collection($changedQuery->get())
    : $changedQuery->get();
```

### 4. Resposta

```php
return response()->json([
    'changed' => $changed,
    'deleted' => $deletedQuery->get(),
    'serverTime' => Carbon::now()->toIso8601String(),
]);
```

---

## 📝 Request de Validação

### SyncServicesRequest

```php
<?php

namespace App\Http\Requests;

use App\Support\SyncValidator;

class SyncServicesRequest extends SyncValidator
{
    // Herda validação de SyncValidator
}
```

### SyncValidator

Validação base para sync requests:

```php
public function rules(): array
{
    return [
        'business_id' => 'required|integer|exists:businesses,business_id',
        'updated_since' => 'nullable|date',
        'exclude_ids' => 'nullable|array',
        'exclude_ids.*' => 'integer',
    ];
}
```

---

## 💻 Exemplo Prático

### Formato de Resposta

```json
{
  "changed": [
    {
      "id": 1,
      "name": "Serviço Atualizado",
      "business_id": 1,
      "updated_at": "2024-01-01T12:00:00Z"
    },
    {
      "id": 2,
      "name": "Novo Serviço",
      "business_id": 1,
      "created_at": "2024-01-01T11:00:00Z"
    }
  ],
  "deleted": [
    {
      "id": 3,
      "deleted_at": "2024-01-01T10:00:00Z"
    }
  ],
  "serverTime": "2024-01-01T13:00:00Z"
}
```

### Uso no Frontend

#### Primeira Sincronização

```typescript
// Sem updated_since - busca tudo
const { changed, deleted, serverTime } = await api.syncDelta({
  business_id: 1
})
```

#### Sincronizações Subsequentes

```typescript
// Com updated_since - busca apenas mudanças
const { changed, deleted, serverTime } = await api.syncDelta({
  business_id: 1,
  updated_since: lastSyncTime, // Timestamp da última sync
  exclude_ids: [1, 2, 3]        // IDs já conhecidos
})
```

---

## ⚠️ Casos Especiais

### 1. Entidades com Primary Key Não Padrão

```php
// Service usa service_id como primary key
return $this->performSync(
    Service::class,
    $businessId,
    $since,
    $excludeIds,
    ['services.service_id as id', 'services.deleted_at'], // Alias necessário para 'id'
    ServiceResource::class
);
```

### 2. Entidades Sem Soft Delete

Se entidade não usa soft delete, ajuste `deletedSelect`:

```php
// Apenas id (sem deleted_at)
['services.service_id as id']
```

**Nota:** `onlyDeleted()` não funcionará, mas `deleted` será array vazio, o que é correto (hard delete não é rastreável facilmente sem log de auditoria).

### 3. Entidades Globais

Para entidades globais (ex: `lookups`), não aplicar filtro de tenant:

```php
public function sync(SyncLookupsRequest $request)
{
    // Não usar performSync (pois ele aplica filtro de tenant)
    // Implementar manualmente sem filtro de tenant
}
```

---

## ✅ Boas Práticas

### 1. Sempre Usar SyncableController

✅ **Bom:**
```php
use SyncableController;

public function sync(...) {
    return $this->performSync(...);
}
```

❌ **Ruim:**
```php
// Implementar manualmente sem padrão
public function sync(...) {
    // Código duplicado
}
```

### 2. Usar SyncScopes no Model

✅ **Bom:**
```php
// Model usa SyncScopes
Service::changedSince($since)->excludeIds($ids)->get();
```

### 3. Sempre Retornar serverTime

✅ **Bom:**
```php
'serverTime' => Carbon::now()->toIso8601String()
```

### 4. Usar Resource para Serialização

✅ **Bom:**
```php
return $this->performSync(..., ServiceResource::class);
```

❌ **Ruim:**
```php
return $this->performSync(..., null); // Sem serialização consistente
```

---

## 🔧 Troubleshooting

### Problema: Sync Retorna Dados de Outro Tenant

**Causa:** Filtro de tenant não aplicado.

**Solução:**
-   Verificar se Model tem scope `forBusiness()`.
-   Verificar se `performSync()` está sendo usado corretamente.

### Problema: Deleted Não Funciona

**Causa:** Model não usa SoftDeletes ou `deletedSelect` incorreto.

**Solução:**
-   Adicionar `use SoftDeletes;` no Model.
-   Verificar `deletedSelect` inclui `deleted_at`.

---

## 📚 Referências

-   **SyncableController**: `app/Http/Controllers/Concerns/SyncableController.php`
-   **SyncScopes**: `app/Models/Concerns/SyncScopes.php`
-   **SyncValidator**: `app/Support/SyncValidator.php`
-   **Exemplos**:
    -   `app/Http/Controllers/Api/ServiceController.php`
    -   `app/Http/Controllers/Api/UserController.php`
