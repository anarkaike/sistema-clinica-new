---
title: API Resources
subtitle: Serialização e Transformação de Dados
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Padrões de Backend](README.md)

# 📤 API Resources - Serialização de Dados

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Guia de Adição de Entidades](../../40--entities/00--getting-started.md) - Para criar resources de novas entidades

## Visão Geral

**API Resources** são classes que transformam Models Eloquent em arrays JSON para respostas da API. Todos os Resources herdam de `BaseResource` que fornece helpers comuns.

## BaseResource

### Propósito

`BaseResource` é a classe base que fornece funcionalidades comuns a todos os Resources.

### Métodos Disponíveis

#### `iso($value): ?string`

Converte timestamps para formato ISO8601:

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

**Por que usar:** Garante formato consistente de timestamps em todas as respostas da API.

## Criando um Resource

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

Se a primary key não é `id`, normalize:

```php
'id' => $this->service_id ?? $this->id,
```

**Por que:** Frontend espera sempre `id`, não `service_id`.

### Campos Ocultos

Nunca exponha campos sensíveis:

```php
// ❌ Ruim: Expor password
'password' => $this->password,

// ✅ Bom: Ocultar password
// Não incluir no array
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

Use `when()` para campos condicionais:

```php
'deleted_at' => $this->when($this->deleted_at, function () {
    return $this->iso($this->deleted_at);
}),
```

Ou simplesmente:

```php
'deleted_at' => $this->iso($this->deleted_at), // Retorna null se não existir
```

### Relacionamentos

Inclua relacionamentos quando necessário:

```php
'business' => new BusinessResource($this->whenLoaded('business')),
'service_category' => new ServiceCategoryResource($this->whenLoaded('serviceCategorie')),
```

**Nota:** Use `whenLoaded()` para evitar N+1 queries.

## Collections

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

## Convenções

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
'created_at' => $this->created_at->toIso8601String(), // Verboso
```

### 3. Campos Ocultos

✅ **Bom:** Nunca expor campos sensíveis

```php
// UserResource não inclui password
```

### 4. Normalização de Tipos

✅ **Bom:** Garantir tipos consistentes

```php
'is_active' => (bool) $this->is_active,
'price' => (float) $this->price,
```

## Exemplos Completos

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

## Boas Práticas

### 1. Sempre Herdar de BaseResource

✅ **Bom:**
```php
class ServiceResource extends BaseResource
```

❌ **Ruim:**
```php
class ServiceResource extends JsonResource // Perde helpers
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

## Referências

- **BaseResource**: `app/Http/Resources/BaseResource.php`
- **Exemplos**: 
  - `app/Http/Resources/ServiceResource.php`
  - `app/Http/Resources/UserResource.php`

---

**Última atualização**: 2025-01-XX
