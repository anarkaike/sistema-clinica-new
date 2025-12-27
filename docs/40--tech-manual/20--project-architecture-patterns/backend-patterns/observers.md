---
title: Observers
subtitle: Eventos de Modelo e Side Effects
description: Padrões para uso de Observers, eventos de modelo e boas práticas.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Observers

# 👁️ Observers

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Classes que escutam eventos de Models Eloquent para executar lógica adicional (side effects).**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Models](models.md) • [Services](services.md) • [Backend Patterns](README.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Quando Usar](#-quando-usar-observers) • [Estrutura](#-estrutura-básica) • [Exemplos](#-exemplos-no-projeto) • [Eventos](#-eventos-disponíveis) • [Boas Práticas](#-boas-práticas)

## 🔭 Visão Geral

**Observers** são classes que escutam eventos de Models Eloquent (creating, created, updating, updated, deleting, deleted) para executar lógica adicional automaticamente.

Eles permitem desacoplar a lógica de "efeitos colaterais" (side effects) da lógica principal de criação/atualização do modelo.

---

## 🚦 Quando Usar Observers

### ✅ Usar Observer Quando:

1.  **Side effects** após criação/atualização (ex: criar relacionamento automático)
2.  **Auditoria** (log de mudanças)
3.  **Normalização** de dados antes de salvar (embora Mutators sejam preferíveis para casos simples)
4.  **Cache invalidation** após mudanças
5.  **Notificações** após eventos

### ❌ Não Usar Observer Quando:

1.  **Validação** (use Form Request)
2.  **Autorização** (use Policy)
3.  **Lógica de negócio complexa** (use Service)
4.  **Transações críticas** (onde falha no observer deve reverter tudo explicitamente - embora observers rodem na transação, a visibilidade é menor)

---

## 🏗️ Estrutura Básica

```php
<?php

namespace App\Observers;

use App\Models\User;

class UserObserver
{
    public function created(User $user): void
    {
        // Lógica após criação
    }
    
    public function updating(User $user): void
    {
        // Lógica antes de atualizar
    }
    
    public function deleted(User $user): void
    {
        // Lógica após exclusão
    }
}
```

---

## 🧩 Exemplos no Projeto

### UserObserver

**Arquivo:** `app/Observers/UserObserver.php`

**Propósito:** Cria `Membership` automaticamente quando User é criado.

```php
public function created(User $user): void
{
    $req = request();
    $businessId = null;
    
    if ($req) {
        $businessId = (int) ($req->input('business_id') ?: 0);
        if (!$businessId) {
            $ctx = TenantContext::fromRequest($req);
            $businessId = (int) ($ctx->businessId() ?: 0);
        }
    }
    
    if ($businessId) {
        $businessExists = Business::where('business_id', $businessId)->exists();
        
        if ($businessExists) {
            $exists = Membership::query()
                ->where('user_id', $user->id)
                ->where('business_id', $businessId)
                ->exists();
                
            if (!$exists) {
                // Cria membership admin padrão
                $this->createAdminMembership($user, $businessId);
            }
        }
    }
}
```

### SaleItemObserver

**Arquivo:** `app/Observers/SaleItemObserver.php`

**Propósito:** Recalcula totais da venda quando SaleItem é criado/atualizado/deletado.

```php
public function created(SaleItem $saleItem): void
{
    $this->recalculateSaleTotals($saleItem->sale_id);
}

protected function recalculateSaleTotals(int $saleId): void
{
    $sale = Sale::find($saleId);
    if (!$sale) {
        return;
    }

    $totalAmount = SaleItem::where('sale_id', $saleId)
        ->sum('total_price');

    $discountAmount = $sale->discount_amount ?? 0;
    $finalAmount = $totalAmount - $discountAmount;

    $sale->update([
        'total_amount' => $totalAmount,
        'final_amount' => max(0, $finalAmount),
    ]);
}
```

### MembershipObserver

**Arquivo:** `app/Observers/MembershipObserver.php`

**Propósito:** Invalida cache de permissões quando Membership é criado/atualizado/deletado.

```php
public function created(Membership $membership): void
{
    $this->invalidateUserPermissionsCache($membership->user_id);
}
```

### Observers Vazios

Alguns Observers são criados vazios/comentados para facilitar implementação futura e manter consistência na estrutura.

```php
class ServiceObserver
{
    public function created(Service $service): void
    {
        // Lógica adicional após criação se necessário
    }
}
```

---

## 📦 Registro de Observers

### AppServiceProvider

Todos os Observers são registrados no `AppServiceProvider::boot()`:

```php
public function boot(): void
{
    // Observers específicos (podem ter lógica customizada)
    \App\Models\Business::observe(\App\Observers\BusinessObserver::class);
    \App\Models\Membership::observe(\App\Observers\MembershipObserver::class);
    \App\Models\SaleItem::observe(\App\Observers\SaleItemObserver::class);
    // ... outros observers
    
    // ModelObserver genérico para modelos sem Observer específico
    \App\Models\Cache::observe(ModelObserver::class);
    \App\Models\Session::observe(ModelObserver::class);
}
```

---

## ⚡ Eventos Disponíveis

### Creating / Created

```php
public function creating(User $user): void
{
    // Antes de criar (ainda não salvo no banco)
    // Bom para: Gerar UUIDs, Slugs, Default Values
}

public function created(User $user): void
{
    // Após criar (já salvo no banco)
    // Bom para: Criar relacionamentos, Enviar emails
}
```

### Updating / Updated

```php
public function updating(User $user): void
{
    // Antes de atualizar
    // Bom para: Validar mudanças, Calcular campos derivados
}

public function updated(User $user): void
{
    // Após atualizar
    // Bom para: Sync com serviços externos
}
```

### Deleting / Deleted

```php
public function deleting(User $user): void
{
    // Antes de excluir
    // Bom para: Limpar arquivos relacionados
}

public function deleted(User $user): void
{
    // Após excluir
    // Bom para: Logs de auditoria
}
```

---

## ✅ Boas Práticas

### 1. Usar para Side Effects Automáticos

✅ **Bom:**
```php
public function created(User $user): void
{
    // Criar relacionamento automaticamente
    Membership::create([...]);
}
```

### 2. Validar Antes de Criar Relacionamentos

✅ **Bom:**
```php
if ($businessExists) {
    Membership::create([...]);
}
```

### 3. Evitar Lógica Complexa

✅ **Bom:**
```php
public function created(User $user): void
{
    // Lógica simples
    Membership::create([...]);
}
```

❌ **Ruim:**
```php
public function created(User $user): void
{
    // Lógica complexa (deveria estar em Service)
    // Múltiplas validações, integrações, chamadas de API, etc.
}
```

---

## 📚 Referências

-   **Exemplos**:
    -   `app/Observers/UserObserver.php` - Cria Membership automaticamente
    -   `app/Observers/SaleItemObserver.php` - Recalcula totais de venda
    -   `app/Observers/MembershipObserver.php` - Invalida cache de permissões
    -   `app/Observers/ModelObserver.php` - Observer genérico que dispara eventos ModelChanged
