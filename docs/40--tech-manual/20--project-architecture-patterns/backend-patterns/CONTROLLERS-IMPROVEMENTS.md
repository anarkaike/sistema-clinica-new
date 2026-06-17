---
title: Melhorias Sugeridas — Documentação de Controllers
subtitle: Gaps e Adições Recomendadas
description: Recomendações para aprimorar a documentação de controllers baseadas na auditoria.
author: Sistema Clínica Team
status: draft
date: 2026-06-17
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](./README.md) > Melhorias

# 🔧 Melhorias Sugeridas — Documentação de Controllers

Com base na auditoria realizada, recomenda-se adicionar as seguintes seções ao arquivo `controllers.md`:

---

## 1. Seção: ❌ Práticas Proibidas

**Local Sugerido**: Após seção "✅ Padrões e Boas Práticas"

**Conteúdo**:

```markdown
## ❌ Práticas Proibidas

Essas práticas violam o padrão consolidado e **NÃO devem ser usadas**:

### 1. Validação Inline com `$request->validate()`

❌ **Proibido:**
```php
public function store(Request $request)
{
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email',
    ]);
    // ...
}
```

✅ **Obrigatório — Usar FormRequest:**
```php
// app/Http/Requests/UserRequest.php
class UserRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'email' => 'required|email',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => __('validation.name.required'),
            'email.required' => __('validation.email.required'),
        ];
    }
}

// No Controller
public function store(UserRequest $request)
{
    $user = User::create($request->validated());
}
```

**Por quê**: 
- Centraliza validação e mensagens de erro
- Permite reutilização em múltiplos endpoints
- Facilita testes (mocking de FormRequest)
- Segue convenção Laravel moderna

---

### 2. Middleware em Construtores

❌ **Proibido:**
```php
class UserController extends ResourceController
{
    public function __construct(protected UserService $service)
    {
        $this->middleware('auth:sanctum');
        $this->middleware('throttle:api');
    }
}
```

✅ **Obrigatório — Middleware em Rotas:**
```php
// routes/api.php
Route::prefix('v1')
    ->middleware(['auth:sanctum', 'throttle:api'])
    ->group(function () {
        Orion::resource('users', UserController::class);
    });

// No Controller — construtor limpo
class UserController extends ResourceController
{
    public function __construct(protected UserService $service) {}
}
```

**Por quê**:
- Deixa responsabilidades claras (rotas = autenticação, controllers = lógica)
- Mais fácil manter middleware em um lugar
- Segue convenção Laravel moderna

---

### 3. Controllers de CRUD Não Herdando de ResourceController

❌ **Proibido:**
```php
class ServiceController extends Controller  // ❌ Sem ResourceController
{
    protected $model = Service::class;
    protected $request = ServiceRequest::class;
    
    public function index()
    {
        // ❌ Sem filtro automático multi-tenant!
        return Service::all();
    }
}
```

✅ **Obrigatório — Herdar de ResourceController:**
```php
class ServiceController extends ResourceController
{
    protected $model = Service::class;
    protected $request = ServiceRequest::class;
    // ✅ Filtro multi-tenant automático
}
```

**Por quê**:
- Garante filtro multi-tenant automático
- Evita exposição de dados entre tenants (risco de segurança)
- Reduz código boilerplate

---

### 4. Lógica de Negócio No Controller

❌ **Proibido:**
```php
public function store(UserRequest $request)
{
    // ❌ Lógica complexa no controller
    $user = User::create($request->validated());
    
    // Send welcome email
    Mail::to($user)->send(new WelcomeMail());
    
    // Create default preferences
    UserPreference::create(['user_id' => $user->id]);
    
    // Log to external service
    Sentry::captureMessage("New user: {$user->email}");
    
    return new UserResource($user);
}
```

✅ **Obrigatório — Usar Service Layer:**
```php
// app/Services/UserService.php
class UserService
{
    public function registerUser(array $data): User
    {
        return DB::transaction(function () use ($data) {
            $user = User::create($data);
            
            Mail::to($user)->send(new WelcomeMail());
            UserPreference::create(['user_id' => $user->id]);
            Sentry::captureMessage("New user: {$user->email}");
            
            return $user;
        });
    }
}

// No Controller
public function store(UserRequest $request)
{
    $user = $this->userService->registerUser($request->validated());
    return new UserResource($user);
}
```

**Por quê**:
- Controllers ficam magros (15-20 linhas)
- Lógica é testável isoladamente
- Reutilizável em múltiplos endpoints

---

### 5. Sem Type Hints de Retorno

❌ **Proibido:**
```php
public function index(Request $request)  // ❌ Sem return type
{
    return response()->json([...]);
}

public function store(UserRequest $request)  // ❌ Sem return type
{
    return new UserResource($user);
}
```

✅ **Obrigatório — Adicionar Type Hints:**
```php
use Illuminate\Http\JsonResponse;

public function index(Request $request): JsonResponse  // ✅
{
    return response()->json([...]);
}

public function store(UserRequest $request): UserResource  // ✅
{
    return new UserResource($user);
}
```

**Por quê**:
- Documenta intent do método
- Melhora autocomplete de IDE
- Catches bugs em tempo de desenvolvimento

---

### 6. Controllers Sem Documentação de Filtros/Buscas

❌ **Proibido:**
```php
public function searchableBy(): array
{
    return ['name', 'description', 'email', 'phone', 'status'];
}

public function filterableBy(): array
{
    return ['id', 'name', 'email', 'status', 'created_at'];
}
```

✅ **Obrigatório — Documentar Campos:**
```php
/**
 * Campos que podem ser buscados via parâmetro ?search=termo
 * 
 * Exemplos:
 * - GET /api/v1/users?search=João
 * - GET /api/v1/users?search=joao@email.com
 */
public function searchableBy(): array
{
    return ['name', 'email'];
}

/**
 * Campos que podem ser filtrados via query string
 * 
 * Exemplos:
 * - GET /api/v1/users?filter[status]=active
 * - GET /api/v1/users?filter[business_id]=123
 */
public function filterableBy(): array
{
    return ['id', 'status', 'business_id', 'created_at'];
}
```

**Por quê**:
- API fica autodocumentada
- Evita consultas sobre comportamento esperado
- Facilita consumo da API

---
```

---

## 2. Seção: 🧪 Testando Controllers

**Local Sugerido**: Antes de "📚 Referências"

**Conteúdo**:

```markdown
## 🧪 Testando Controllers

Ao testar controllers Orion + ResourceController:

### Teste Básico de CRUD

```php
<?php

namespace Tests\Feature;

use App\Models\Service;
use Tests\TestCase;

class ServiceControllerTest extends TestCase
{
    private Service $service;

    protected function setUp(): void
    {
        parent::setUp();
        
        $this->actingAsUser();  // Helper que autentica usuário
        $this->service = Service::factory()->create();
    }

    public function test_index_returns_services(): void
    {
        $response = $this->get('/api/v1/services');
        
        $response->assertStatus(200)
            ->assertJsonStructure([
                'data' => [
                    '*' => ['service_id', 'name', 'price']
                ]
            ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $response = $this->post('/api/v1/services', []);
        
        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'price']);
    }

    public function test_store_creates_service(): void
    {
        $response = $this->post('/api/v1/services', [
            'name' => 'Massagem',
            'price' => 100.00,
            'duration_minutes' => 60,
        ]);
        
        $response->assertStatus(201);
        $this->assertDatabaseHas('services', ['name' => 'Massagem']);
    }

    public function test_filters_by_business_id_automatically(): void
    {
        $otherBusiness = Service::factory()
            ->for(Business::factory())
            ->create();
        
        $response = $this->get('/api/v1/services');
        
        // Só retorna serviços do tenant atual
        $this->assertCount(1, $response->json('data'));
        $this->assertNotContains($otherBusiness->id, $response->json('data.*.id'));
    }
}
```

### Teste de Busca e Filtros

```php
public function test_search_filters_by_name(): void
{
    Service::factory()->create(['name' => 'Massagem Terapêutica']);
    Service::factory()->create(['name' => 'Acupuntura']);
    
    $response = $this->get('/api/v1/services?search=Massa');
    
    $this->assertCount(1, $response->json('data'));
    $this->assertEquals('Massagem Terapêutica', $response->json('data.0.name'));
}

public function test_filter_by_is_active(): void
{
    Service::factory()->active()->create();
    Service::factory()->inactive()->create();
    
    $response = $this->get('/api/v1/services?filter[is_active]=true');
    
    $this->assertCount(1, $response->json('data'));
}
```

---
```

---

## 3. Seção: 🔐 Multi-Tenancy em Controllers

**Local Sugerido**: Após "🌌 Laravel Orion"

**Conteúdo**:

```markdown
## 🔐 Multi-Tenancy em Controllers

### Como Funciona Automaticamente

1. **Requisição chega** com `Authorization: Bearer token`
2. **Orion aplica middleware** `auth:sanctum`
3. **ResourceController.buildFetchQueryBase()** é chamado
4. **TenantContext.businessId()** extrai tenant da sessão/token
5. **Scope forBusiness()** filtra automaticamente

### Quando Desabilitar (Raro)

Só desabilite se o recurso é **realmente global**:

```php
class LookupController extends ResourceController
{
    protected function businessFilterEnabled(): bool
    {
        return false;  // Lookups são compartilhados entre tenants
    }
}
```

### Entidades com business_id Indireto

Se um modelo **não tem** coluna `business_id` direto:

```php
// Caso: Users via Memberships
class UserController extends ResourceController
{
    protected $model = User::class;
    
    // User.forBusiness() já filtra via memberships
    // Não precisa override de businessFilterEnabled()
}
```

---
```

---

## 4. Atualizar Checklist Existente

**Local**: Seção "✅ Padrões e Boas Práticas" — adicionar após item 5:

```markdown
### 6. Sempre Usar FormRequest para Validação

✅ **Bom:**
```php
public function store(UserRequest $request)
{
    $user = User::create($request->validated());
}
```

❌ **Ruim:**
```php
public function store(Request $request)
{
    $request->validate(['name' => 'required']);  // Inline validation
}
```

### 7. Middleware em Rotas, Nunca em Construtores

✅ **Bom:**
```php
// routes/api.php
Route::middleware('auth:sanctum')->group(fn () => 
    Orion::resource('users', UserController::class)
);
```

❌ **Ruim:**
```php
public function __construct()
{
    $this->middleware('auth:sanctum');  // Em construtor
}
```

### 8. Type Hints de Retorno Obrigatório

✅ **Bom:**
```php
public function index(Request $request): JsonResponse
public function store(UserRequest $request): UserResource
public function show(User $user): UserResource
```

❌ **Ruim:**
```php
public function index(Request $request)     // Sem type hint
public function store(UserRequest $request) // Sem type hint
```

---
```

---

## 📋 Resumo de Adições Recomendadas

| Seção | Local | Prioridade | Estimativa |
|-------|-------|-----------|-----------|
| ❌ Práticas Proibidas | Após "✅ Padrões" | 🔴 ALTA | 30 min |
| 🧪 Testando Controllers | Antes de "📚 Referências" | 🟠 MÉDIA | 40 min |
| 🔐 Multi-Tenancy (aprofundar) | Após "🌌 Laravel Orion" | 🟠 MÉDIA | 20 min |
| Atualizar Checklist | Seção existente | 🟡 BAIXA | 10 min |

**Total Estimado**: ~100 min (2 horas)

---

## 🎯 Próximos Passos

1. ✅ Aplicar correções críticas (MigrationController, FormRequests)
2. ✅ Validar PatientsController
3. 📝 Atualizar `controllers.md` com estas sugestões
4. 🧪 Adicionar testes de exemplo
5. 📋 Rever e consolidar documentação

---

**Prioridade**: 🟠 MÉDIA (após aplicar fixes críticos)  
**Revisor**: Sistema Clínica Team  
**Data**: 2026-06-17
