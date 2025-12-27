---
title: Observers
subtitle: Eventos de Modelo e Side Effects
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Padrões de Backend](README.md)

# 👁️ Observers - Eventos de Model

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

## Visão Geral

**Observers** são classes que escutam eventos de Models Eloquent (creating, created, updating, updated, deleting, deleted) para executar lógica adicional automaticamente.

## Quando Usar Observers

### ✅ Usar Observer Quando:

1. **Side effects** após criação/atualização (ex: criar relacionamento)
2. **Auditoria** (log de mudanças)
3. **Normalização** de dados antes de salvar
4. **Cache invalidation** após mudanças
5. **Notificações** após eventos

### ❌ Não Usar Observer Quando:

1. **Validação** (use Form Request)
2. **Autorização** (use Policy)
3. **Lógica de negócio complexa** (use Service)

## Estrutura Básica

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

## Exemplos no Projeto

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
                $adminRole = Role::where('slug', 'admin')->first();
                if (!$adminRole) {
                    $adminRole = Role::create([
                        'slug' => 'admin',
                        'role_name' => 'Administrador',
                    ]);
                }
                
                Membership::query()->create([
                    'user_id' => $user->id,
                    'business_id' => $businessId,
                    'role_id' => $adminRole->getKey(),
                    'status' => 'active',
                ]);
            }
        }
    }
}
```

## Registro de Observers

### AppServiceProvider

```php
public function boot(): void
{
    User::observe(UserObserver::class);
    Service::observe(ServiceObserver::class);
}
```

## Eventos Disponíveis

### Creating / Created

```php
public function creating(User $user): void
{
    // Antes de criar (ainda não salvo no banco)
}

public function created(User $user): void
{
    // Após criar (já salvo no banco)
}
```

### Updating / Updated

```php
public function updating(User $user): void
{
    // Antes de atualizar
}

public function updated(User $user): void
{
    // Após atualizar
}
```

### Deleting / Deleted

```php
public function deleting(User $user): void
{
    // Antes de excluir
}

public function deleted(User $user): void
{
    // Após excluir
}
```

## Boas Práticas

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
    // Múltiplas validações, integrações, etc.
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

Alguns Observers são criados vazios/comentados para facilitar implementação futura:

```php
class ServiceObserver
{
    public function created(Service $service): void
    {
        // Lógica adicional após criação se necessário
    }
    
    public function updated(Service $service): void
    {
        // Lógica adicional após atualização se necessário
    }
    
    public function deleted(Service $service): void
    {
        // Lógica adicional após exclusão se necessário
    }
}
```

## Registro de Observers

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

## Referências

- **Exemplos**: 
  - `app/Observers/UserObserver.php` - Cria Membership automaticamente
  - `app/Observers/SaleItemObserver.php` - Recalcula totais de venda
  - `app/Observers/MembershipObserver.php` - Invalida cache de permissões
  - `app/Observers/ModelObserver.php` - Observer genérico que dispara eventos ModelChanged

---

**Última atualização**: 2025-01-XX
