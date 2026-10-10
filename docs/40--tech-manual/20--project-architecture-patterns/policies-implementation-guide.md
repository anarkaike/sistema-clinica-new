# Guia Prático: Implementando Policies

**Objetivo**: Criar policies seguras e testáveis seguindo o padrão consolidado.

---

## 🚀 Quick Start

### Cenário 1: Nova Entidade Multi-Tenant (80% dos casos)

**Exemplo**: Adicionar `CommentPolicy` para `Comment` model que pertence a um business.

#### 1️⃣ Criar a Policy

```bash
php artisan make:policy CommentPolicy --model=Comment --no-interaction
```

#### 2️⃣ Implementar com Trait

```php
<?php

namespace App\Policies;

use App\Policies\Concerns\EnforcesTenantOwnership;

class CommentPolicy
{
    use EnforcesTenantOwnership;
    
    // Herda automaticamente: viewAny, view, create, update, delete
    // com lógica de tenant ownership
}
```

#### 3️⃣ Registrar no AuthServiceProvider

```php
protected $policies = [
    \App\Models\Comment::class => \App\Policies\CommentPolicy::class,
];
```

#### 4️⃣ Testar

```bash
php artisan make:test --phpunit Policies/CommentPolicyTest --no-interaction
```

```php
<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Comment;
use App\Models\User;
use Tests\TestCase;

class CommentPolicyTest extends TestCase
{
    public function test_user_can_view_own_business_comments(): void
    {
        $business = Business::factory()->create();
        $user = User::factory()
            ->has(Membership::factory()->state(['business_id' => $business->business_id]))
            ->create();
        $comment = Comment::factory()->create(['business_id' => $business->business_id]);

        $this->actingAs($user);
        request()->headers->set('X-Business-Id', (string) $business->business_id);

        $this->assertTrue($user->can('view', $comment));
    }

    public function test_user_cannot_view_other_business_comments(): void
    {
        $business1 = Business::factory()->create();
        $business2 = Business::factory()->create();
        $user = User::factory()
            ->has(Membership::factory()->state(['business_id' => $business1->business_id]))
            ->create();
        $comment = Comment::factory()->create(['business_id' => $business2->business_id]);

        $this->actingAs($user);
        request()->headers->set('X-Business-Id', (string) $business1->business_id);

        $this->assertFalse($user->can('view', $comment));
    }
}
```

#### 5️⃣ Usar no Controller

```php
public function show(Comment $comment)
{
    $this->authorize('view', $comment);
    return CommentResource::make($comment);
}
```

---

### Cenário 2: Modelo com Lógica de Acesso Especial

**Exemplo**: `DocPolicy` — docs podem ter visibility levels (private, team, public_link).

#### 1️⃣ Estender com Métodos Customizados

```php
<?php

namespace App\Policies;

use App\Models\Doc;
use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;

class DocPolicy
{
    use EnforcesTenantOwnership;

    /**
     * Verifica acesso baseado em visibility rules específicas.
     */
    public function view(User $user, Doc $doc): bool
    {
        // Docs globais sempre acessíveis
        if ($doc->is_global) {
            return true;
        }

        // Docs com public link acessíveis
        if ($doc->visibility_level === 'public_link') {
            return true;
        }

        // Verificar acesso via doc_users pivot
        if (! $doc->isAccessibleBy($user->id)) {
            return false;
        }

        // Verificar isolamento de tenant
        $businessId = $this->userBusinessId($user);
        if (! $businessId) {
            return false;
        }

        return $doc->business_id === $businessId;
    }

    /**
     * Apenas donos e editors podem atualizar.
     */
    public function update(User $user, Doc $doc): bool
    {
        if ($doc->is_global) {
            // Global docs editáveis apenas por admins (via gate)
            return true;
        }

        if (! $doc->canBeEditedBy($user->id)) {
            return false;
        }

        return $this->owns($user, $doc);
    }

    /**
     * Apenas donos podem deletar.
     */
    public function delete(User $user, Doc $doc): bool
    {
        if ($doc->owner_id === $user->id) {
            return $this->owns($user, $doc);
        }

        return false;
    }
}
```

#### 2️⃣ Testar Cenários Específicos

```php
public function test_doc_with_public_link_is_accessible_to_anyone(): void
{
    $doc = Doc::factory()->create(['visibility_level' => 'public_link']);
    $user = User::factory()->create();

    $this->assertTrue($user->can('view', $doc));
}

public function test_doc_owner_can_update(): void
{
    $doc = Doc::factory()->create(['owner_id' => $this->user->id, 'business_id' => $this->business->business_id]);

    $this->actingAs($this->user);
    $this->assertTrue($this->user->can('update', $doc));
}

public function test_non_owner_cannot_delete(): void
{
    $user1 = User::factory()->create();
    $user2 = User::factory()->create();
    $doc = Doc::factory()->create(['owner_id' => $user1->id, 'business_id' => $this->business->business_id]);

    $this->actingAs($user2);
    $this->assertFalse($user2->can('delete', $doc));
}
```

---

### Cenário 3: Modelo "Sistema" (Não Multi-Tenant)

**Exemplo**: `MarketVerticalPolicy` — public, todos podem ver.

```php
<?php

namespace App\Policies;

use App\Models\MarketVertical;
use App\Models\User;

class MarketVerticalPolicy
{
    /**
     * Hook global: view/viewAny sempre públicas.
     */
    public function before(?User $user, string $ability): ?bool
    {
        if (in_array($ability, ['viewAny', 'view'])) {
            return true;
        }

        return null;
    }

    /**
     * Apenas admins podem modificar.
     */
    public function create(User $user): bool
    {
        return $user->hasRole('admin');
    }

    public function update(User $user, MarketVertical $model): bool
    {
        return $user->hasRole('admin');
    }

    public function delete(User $user, MarketVertical $model): bool
    {
        return $user->hasRole('admin');
    }
}
```

**Padrão**: Use `before()` para short-circuit checks globais.

---

## 🔍 Checklist de Implementação

### Design Phase

- [ ] Entidade é multi-tenant? (Tem `business_id`?)
- [ ] Entidade tem lógica de acesso especial? (roles, visibility, ownership)
- [ ] Entidade é pública ou sistema-wide?
- [ ] Há casos de edge? (soft delete, global records, links públicos)

### Implementation

- [ ] Policy criada com `php artisan make:policy`
- [ ] Trait ou métodos customizados adicionados
- [ ] Registrada em `AuthServiceProvider::$policies`
- [ ] Type hints específicos (não `Model`)
- [ ] PHPDoc nos métodos

### Testing

- [ ] Happy path: usuário com acesso
- [ ] Sad path: usuário sem acesso
- [ ] Cross-tenant: usuário de outro tenant
- [ ] Special cases: soft delete, global records, edge conditions
- [ ] Test file nomeado `{Entity}PolicyTest`

### Documentation

- [ ] Métodos documentados com `/** @comment */`
- [ ] Exceções customizadas explicadas
- [ ] Casos de edge documentados no guia

---

## 🚨 Troubleshooting

### Problema: "Policy não funciona"

**Checklist**:
1. ✅ Policy registrada em `AuthServiceProvider::$policies`?
2. ✅ Modelo importado corretamente?
3. ✅ Usar `$this->authorize()` no controller, não `if (! $user->can())`?
4. ✅ Header `X-Business-Id` sendo passado?

**Debug**:
```php
// No controller
dd($user->can('view', $model)); // false?

// Adicionar logging temporário em policy
Log::info('Policy check', [
    'user_id' => $user->id,
    'user_business_id' => $this->userBusinessId($user),
    'model_business_id' => $this->modelTenantId($model),
]);
```

---

### Problema: "Usuário consegue ver dados de outro tenant"

**Causas**:
1. Policy retorna `true` sem verificar `owns()`
2. Model não carregado corretamente (attributes vazios)
3. Header `X-Business-Id` errado ou ausente

**Verificar**:
```php
// No teste
$this->assertTrue($model->business_id === $business->business_id);
request()->headers->get('X-Business-Id'); // Deve ser business_id correto
```

---

### Problema: "Policy lenta"

**Causas**:
1. Query N+1 na policy
2. `fresh()` sendo chamado desnecessariamente
3. Logging excessivo

**Solução**:
```php
// ❌ RUIM
foreach ($models as $model) {
    $this->authorize('view', $model); // Query por modelo!
}

// ✅ BOM
$authorizedIds = $user->can('viewAny')
    ? $models->pluck('id')
    : [];
```

---

## 📋 Template Mínimo

```php
<?php

namespace App\Policies;

use App\Models\User;
use App\Models\YourModel;
use App\Policies\Concerns\EnforcesTenantOwnership;

class YourModelPolicy
{
    use EnforcesTenantOwnership;

    /**
     * Determine whether the user can view any models.
     * 
     * Note: viewAny() usa fallback da trait (retorna true).
     * Se precisa restringir, sobrescrever aqui.
     */
    public function viewAny(User $user): bool
    {
        return true; // Ou $this->userBusinessId($user) !== null
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, YourModel $model): bool
    {
        return $this->owns($user, $model);
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $this->userBusinessId($user) !== null;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, YourModel $model): bool
    {
        return $this->owns($user, $model);
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, YourModel $model): bool
    {
        return $this->owns($user, $model);
    }
}
```

---

## 📚 Referências

- [Laravel Policies Docs](https://laravel.com/docs/12.x/authorization#policies)
- [Post #27: Policies Granulares](./../../posts/post--027--policies-granulares-autorizacao-sem-gambiarra.md)
- [Security Implementations](../security-implementations.md)
- [Trait: EnforcesTenantOwnership](../../../Policies/Concerns/EnforcesTenantOwnership.php)

---

**Última atualização**: 2026-06-17
