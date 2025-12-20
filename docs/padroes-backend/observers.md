# Observers - Eventos de Model

> 📚 **Índice da Documentação**: Veja [docs/README.md](../README.md) para navegar por toda a documentação do sistema.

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

## Exemplo: UserObserver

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

## Referências

- **Exemplos**: 
  - `app/Observers/UserObserver.php`
  - `app/Observers/ServiceObserver.php`

---

**Última atualização**: 2025-01-XX
