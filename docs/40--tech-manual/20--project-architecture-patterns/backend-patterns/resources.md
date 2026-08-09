---
title: API Resources
subtitle: Serialização e Transformação de Dados
description: Padrões de API Resources, normalização de dados e performance.
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > API Resources

# 📤 API Resources

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Classes responsáveis por transformar Models Eloquent em respostas JSON padronizadas.**

> 📅 **Última Atualização**: 2026-06-17 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Controllers](controllers.md) • [Models](models.md) • [Guia de Adição de Entidades](../../40--entities/00--getting-started.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Status de Conformidade](#-status-de-conformidade) • [BaseResource](#-baseresource) • [Criando um Resource](#-criando-um-resource) • [Collections](#-collections) • [Convenções](#-convenções) • [Boas Práticas](#-boas-práticas) • [Histórico](#-histórico-de-mudanças)

## 🔭 Visão Geral

**API Resources** são classes que transformam Models Eloquent em arrays JSON para respostas da API. Todos os Resources herdam de `BaseResource` que fornece helpers comuns.

Isso garante que a estrutura da API seja desacoplada da estrutura do banco de dados, permitindo mudanças no banco sem quebrar contratos de API.

---

## 📊 Status de Conformidade

✅ **100% de Conformidade ao Padrão** (atualizado em 2026-06-17)

| Métrica | Resultado | Status |
|---------|-----------|--------|
| **Resources estendendo BaseResource** | 48/48 (100%) | ✅ |
| **Collections com $collects** | 45/45 (100%) | ✅ |
| **Timestamps usando iso()** | 48/48 (100%) | ✅ |

**Nota**: Todas as mudanças de conformidade foram implementadas em 2026-06-17. Ver [Histórico de Mudanças](#-histórico-de-mudanças) para detalhes.

---

## 🧱 BaseResource

### Propósito

`BaseResource` é a classe base que fornece funcionalidades comuns a todos os Resources do sistema.

### Métodos Disponíveis

#### `iso($value): ?string`

Converte timestamps para formato ISO8601 de forma consistente:

```php
protected function iso($value): ?string
{
    return optional($value)->toIso8601String();
}
```

**Uso:**
```php
'created_at' => $this->iso($this->created_at),
'updated_at' => $this->iso($this->updated_at),
```

**Por que usar:** Garante formato consistente de timestamps em todas as respostas da API, facilitando o parse no frontend.

---

## 🛠️ Criando um Resource

### Estrutura Básica

```php
<?php

namespace App\Http\Resources;

class ServiceResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->service_id ?? $this->id,
            'business_id' => $this->business_id,
            'name' => $this->name,
            'description' => $this->description,
            'price' => $this->price,
            'is_active' => $this->is_active,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
```

### Normalização de IDs

Se a primary key não é `id`, normalize para `id` na saída da API:

```php
'id' => $this->service_id ?? $this->id,
```

**Por que:** O frontend espera sempre `id` para listas e operações de CRUD, independentemente do nome da coluna no banco (ex: `service_id`).

### Campos Ocultos

Nunca exponha campos sensíveis:

```php
// ❌ Ruim: Expor password
'password' => $this->password,

// ✅ Bom: Ocultar password
// Simplesmente não incluir no array retornado
```

**Exemplo UserResource:**
```php
public function toArray($request): array
{
    return [
        'id' => $this->id,
        'name' => $this->name,
        'email' => $this->email,
        // password e remember_token NÃO são incluídos
    ];
}
```

### Timestamps

Sempre use `iso()` para timestamps:

```php
'created_at' => $this->iso($this->created_at),
'updated_at' => $this->iso($this->updated_at),
'deleted_at' => $this->iso($this->deleted_at),
```

### Campos Condicionais

Use `when()` para campos condicionais ou carregados sob demanda:

```php
'deleted_at' => $this->when($this->deleted_at, function () {
    return $this->iso($this->deleted_at);
}),
```

Ou simplesmente (o helper `iso` trata nulls):

```php
'deleted_at' => $this->iso($this->deleted_at), // Retorna null se não existir
```

### Relacionamentos

Inclua relacionamentos quando necessário, sempre usando `whenLoaded` para evitar problemas de N+1 queries:

```php
'business' => new BusinessResource($this->whenLoaded('business')),
'service_category' => new ServiceCategoryResource($this->whenLoaded('serviceCategorie')),
```

---

## 📦 Collections

### Criando Collection

```php
<?php

namespace App\Http\Resources;

class ServiceCollection extends ResourceCollection
{
    public $collects = ServiceResource::class;
}
```

### Uso

```php
return ServiceResource::collection($services);
// ou
return new ServiceCollection($services);
```

---

## 📏 Convenções

### 1. Serialização Canônica

✅ **Bom:** Sempre retornar mesmo formato
```php
// Sempre retorna 'id', nunca 'service_id'
'id' => $this->service_id ?? $this->id,
```

### 2. Timestamps ISO8601

✅ **Bom:** Sempre usar `iso()`
```php
'created_at' => $this->iso($this->created_at),
```

❌ **Ruim:**
```php
'created_at' => $this->created_at->toIso8601String(), // Verboso e propenso a erro em nulls
```

### 3. Campos Ocultos

✅ **Bom:** Nunca expor campos sensíveis
```php
// UserResource não inclui password
```

### 4. Normalização de Tipos

✅ **Bom:** Garantir tipos consistentes (cast)
```php
'is_active' => (bool) $this->is_active,
'price' => (float) $this->price,
```

---

## 🧩 Exemplos Completos

### ServiceResource

```php
<?php

namespace App\Http\Resources;

class ServiceResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->service_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'service_categorie_id' => $this->service_categorie_id,
            'name' => $this->name,
            'description' => $this->description,
            'duration_minutes' => $this->duration_minutes,
            'price' => $this->price,
            'price_promotional' => $this->price_promotional,
            'min_sessions' => $this->min_sessions,
            'max_sessions' => $this->max_sessions,
            'session_frequency_notes' => $this->session_frequency_notes,
            'pre_service_recommendations' => $this->pre_service_recommendations,
            'post_service_recommendations' => $this->post_service_recommendations,
            'is_active' => $this->is_active,
            'is_package_only' => $this->is_package_only,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
        ];
    }
}
```

### UserResource

```php
<?php

namespace App\Http\Resources;

class UserResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'full_name' => $this->full_name,
            'cpf' => $this->cpf,
            'birth_date' => optional($this->birth_date)->toDateString(),
            'avatar_url' => $this->avatar_url,
            'is_active' => (bool) $this->is_active,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            // password e remember_token NÃO são incluídos
        ];
    }
}
```

---

## ✅ Boas Práticas

### 1. Sempre Herdar de BaseResource

✅ **Bom:**
```php
class ServiceResource extends BaseResource
```

❌ **Ruim:**
```php
class ServiceResource extends JsonResource // Perde helpers iso()
```

### 2. Usar iso() para Timestamps

✅ **Bom:**
```php
'created_at' => $this->iso($this->created_at),
```

❌ **Ruim:**
```php
'created_at' => $this->created_at->toIso8601String(), // Verboso
```

### 3. Normalizar IDs

✅ **Bom:**
```php
'id' => $this->service_id ?? $this->id,
```

### 4. Nunca Expor Campos Sensíveis

✅ **Bom:**
```php
// Não incluir password, tokens, etc.
```

---

## 📚 Referências

-   **BaseResource**: `app/Http/Resources/BaseResource.php`
-   **Exemplos**:
    -   `app/Http/Resources/ServiceResource.php`
    -   `app/Http/Resources/UserResource.php`
    -   `app/Http/Resources/AnamnesisQuestionResource.php`
    -   `app/Http/Resources/ApiKeyResource.php`

---

## 📝 Histórico de Mudanças

### 2026-06-17 - Conformidade Completa

**Objetivo**: Alcançar 100% de conformidade ao padrão de BaseResource e iso()

**Ações Implementadas**:

1. ✅ **Corrigido BusinessResource.php**
   - Alterado: `extends JsonResource` → `extends BaseResource`
   - Alterado: timestamps sem formatação → `iso()` helper
   - Impacto: Consistência de formato em respostas da API

2. ✅ **Refatorado ServiceCollection.php**
   - Alterado: Método `toArray()` customizado → Padrão com `$collects`
   - Removido: Encapsulamento desnecessário em `['data' => ...]`
   - Impacto: Consistência com padrão de Collections

3. ✅ **Migrado 19 Resources para BaseResource**
   - Alterado: `extends JsonResource` → `extends BaseResource`
   - Arquivos: CacheLockResource, CacheResource, FailedJobResource, JobBatchResource, JobResource, LookupResource, MarketVerticalResource, MigrationResource, ModuleResource, PasswordResetTokenResource, PermissionResource, PersonalAccessTokenResource, PlanModuleResource, PlanResource, ProfessionalServiceResource, RolePermissionResource, SessionResource, UserPatientResource, UserProfessionalResource
   - Impacto: Consistência de padrão e manutenibilidade

4. ✅ **Atualizada Documentação**
   - Adicionada seção "Status de Conformidade"
   - Adicionada seção "Histórico de Mudanças"
   - Atualizada data de última modificação

**Validação**:
- ✅ Todos os arquivos validados com Pint (PHP Formatter)
- ✅ Nenhuma quebra de sintaxe
- ✅ Padrão consistente em 100% dos Resources
