# Autorização em Controllers: Padrão Consolidado

**Data**: 2026-06-17  
**Status**: Padrão definido e validado

---

## 🎯 Regra Única

**Toda operação que modifica um recurso (ou lê dados sensíveis) deve chamar `$this->authorize()`.**

---

## 📋 Padrões Consolidados

### Padrão A: ResourceController com Orion (Recomendado)

**Quando usar**: Controllers que herdam de `Orion\Http\Controllers\Controller`

```php
<?php

namespace App\Http\Controllers\Api;

use App\Models\SomeModel;
use Orion\Http\Controllers\Controller;

class SomeModelController extends Controller
{
    public function __construct()
    {
        parent::__construct();
        // Autorização automática em: index, show, store, update, destroy
        $this->authorizeResource(SomeModel::class, 'some_model');
    }

    protected $model = SomeModel::class;
    protected $request = SomeModelRequest::class;

    // Orion cuida de todo CRUD automaticamente
}
```

**Métodos Automatizados**:
- `index()` → `authorize('viewAny')`
- `show()` → `authorize('view')`
- `store()` → `authorize('create')`
- `update()` → `authorize('update')`
- `destroy()` → `authorize('delete')`

**Controllers que usam este padrão**:
- AppointmentController
- SaleController
- SaleItemController
- TransactionController
- **Agora**: BusinessUnitController, NotificationSettingController, AppointmentIntegrationController

---

### Padrão B: ResourceController Manual (Fallback)

**Quando usar**: Controllers com lógica customizada que não pode usar `authorizeResource()`

```php
<?php

class ServiceCategoryController extends Controller
{
    public function create(Request $request)
    {
        $this->authorize('create', ServiceCategory::class);
        
        // Lógica customizada
        return $service->create($request->validated());
    }

    public function update(Request $request, ServiceCategory $category)
    {
        $this->authorize('update', $category);
        
        // Lógica customizada
        return $service->update($category, $request->validated());
    }
}
```

**Controllers que usam este padrão**:
- ServiceCategoryController
- ApiKeyController
- BusinessUnitController (parcialmente, para `update`)

---

### Padrão C: Middleware Authentication + Manual Checks

**Quando usar**: Métodos que precisam de validação além de autorização

```php
<?php

class SomeController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');  // Verificar autenticação
    }

    public function show($id)
    {
        $model = $this->findOrFail($id);
        $this->authorize('view', $model);  // Verificar autorização
        
        return response()->json($model);
    }
}
```

---

## 🚨 Antipadrões (O que NÃO fazer)

### ❌ Antipadrão #1: Sem Autorização
```php
// ERRADO - Qualquer usuário consegue acessar
public function update(Request $request, SomeModel $model)
{
    return $model->update($request->validated());
}
```

**Consequência**: Violação de multi-tenancy, acesso a dados sensíveis

---

### ❌ Antipadrão #2: Autorização Comentada
```php
// ERRADO - Autorização desativada
public function __construct() {
    // $this->authorizeResource(Model::class, 'model');
}
```

**Consequência**: Bypass de segurança

---

### ❌ Antipadrão #3: Verificação Manual sem Throw
```php
// ERRADO - Não throw exception, apenas retorna resposta
public function update(Request $request, Model $model)
{
    if (! $user->can('update', $model)) {
        return $this->forbiddenResponse();
    }
    
    // Continua... risco de executar sem autorizar
}
```

**Consequência**: Lógica duplicada, difícil de testar

---

### ✅ Correto: Usar authorize()
```php
// CORRETO - Throw exception automaticamente
public function update(Request $request, Model $model)
{
    $this->authorize('update', $model);
    
    // Se chegar aqui, tem permissão. Caso contrário, exception
    return $this->updateResource($model);
}
```

---

## 📝 Checklist para Novo Controller

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\YourModelRequest;
use App\Http\Resources\YourModelResource;
use App\Models\YourModel;
use Orion\Http\Controllers\ResourceController;

class YourModelController extends ResourceController
{
    // ✅ 1. Verificar que policy existe: app/Policies/YourModelPolicy.php
    // ✅ 2. Verificar que policy está registrada em AuthServiceProvider
    // ✅ 3. Verificar que model está no $policies array
    
    public function __construct()
    {
        parent::__construct();
        // ✅ 4. Descomentar ou adicionar authorizeResource()
        $this->authorizeResource(YourModel::class, 'your_model');
    }

    protected $model = YourModel::class;
    protected $request = YourModelRequest::class;
    
    // ✅ 5. Se há lógica customizada, adicionar authorize() específico
    public function customAction(YourModel $model)
    {
        $this->authorize('view', $model);
        return $this->doSomething($model);
    }
    
    // ✅ 6. Adicionar testes: tests/Feature/Policies/YourModelPolicyTest.php
}
```

---

## 🧪 Testando Autorização

### Teste de Policy
```php
public function test_user_can_view_own_resource(): void
{
    $business = Business::factory()->create();
    $user = User::factory()
        ->has(Membership::factory()->state(['business_id' => $business->business_id]))
        ->create();
    $model = YourModel::factory()->create(['business_id' => $business->business_id]);

    $this->actingAs($user);
    $this->assertTrue($user->can('view', $model));
}
```

### Teste de Controller/API
```php
public function test_api_denies_unauthorized_user(): void
{
    $user1 = User::factory()->has(Membership::factory())->create();
    $user2 = User::factory()->has(Membership::factory())->create();
    $model = YourModel::factory()->create(['business_id' => $user1->memberships()->first()->business_id]);

    $this->actingAs($user2);
    $response = $this->patchJson("/api/v1/your-models/{$model->id}", [...]);
    
    $response->assertStatus(403);  // Forbidden
}
```

---

## 🔗 Quando usar Cada Padrão

| Situação | Padrão | Exemplo |
|----------|--------|---------|
| CRUD simples com Orion | A: `authorizeResource()` | AppointmentController |
| CRUD com lógica customizada | B: `authorize()` manual | ServiceCategoryController |
| Ação customizada fora CRUD | C: `authorize()` em método | `customAction()` |
| Múltiplas verificações | Combinar B + C | Vários métodos, cada um valida |

---

## 📊 Controllers Validados (2026-06-17)

| Controller | Pattern | Status |
|------------|---------|--------|
| AppointmentController | A | ✅ |
| SaleController | A | ✅ |
| SaleItemController | A | ✅ |
| TransactionController | A | ✅ |
| ServiceCategoryController | B | ✅ |
| ApiKeyController | B | ✅ |
| **BusinessUnitController** | A | ✅ Habilitado (era comentado) |
| **NotificationSettingController** | A | ✅ Habilitado (era comentado) |
| **AppointmentIntegrationController** | A | ✅ Habilitado (era comentado) |

---

## 🚀 Próximos Passos

### Curto Prazo (Validação)
- [ ] Testar os 3 controllers recentemente habilitados
- [ ] Criar testes de API para autorização denial
- [ ] Revisar outros 70+ controllers para gaps

### Médio Prazo (Consolidação)
- [ ] Documentar em CLAUDE.md
- [ ] Criar linter que valida `authorize()` chamado
- [ ] Auditoria de log de denials

### Longo Prazo (Observabilidade)
- [ ] Dashboard de tentativas de acesso negado
- [ ] Alertas de padrões de ataque
- [ ] Relatório trimestral de segurança

---

## 📚 Referências

- [Laravel Authorization](https://laravel.com/docs/12.x/authorization)
- [authorizeResource()](https://laravel.com/docs/12.x/authorization#authorizing-resource-controllers)
- [Policy Pattern](../policies-implementation-guide.md)
- [Trait: EnforcesTenantOwnership](../../../app/Policies/Concerns/EnforcesTenantOwnership.php)

---

**Conclusão**: Padrão A (`authorizeResource()`) é o padrão consolidado. Usar A quando possível, B quando necessário, C para ações customizadas.
