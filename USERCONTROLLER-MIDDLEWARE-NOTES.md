# 📝 UserController — Notas sobre Middleware

**Data**: 2026-06-17  
**Contexto**: Remoção de middleware do construtor e padrão moderno

---

## 🔍 O Que Foi Mudado

### Antes (Anti-padrão)
```php
class UserController extends ResourceController
{
    public function __construct(protected UserService $userService)
    {
        $this->middleware('auth:sanctum');
        parent::__construct();
    }
}
```

### Depois (Padrão Moderno)
```php
class UserController extends ResourceController
{
    public function __construct(protected readonly UserService $userService) {}
}

// Em routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    Orion::resource('users', UserController::class);
});
```

---

## ❓ Por Que Essa Mudança?

### ✅ Padrão Moderno (Laravel 11+)

**Razões**:
1. **Separação de Responsabilidades**
   - Routes = Autenticação e autorização
   - Controllers = Lógica de negócio
   
2. **Mais Fácil de Manter**
   - Todos os middlewares em um lugar (routes)
   - Não espalhados entre construtores
   
3. **Mais Legível**
   - Routes explicitamente mostram o que está protegido
   - Controller fica limpo e focado
   
4. **Mais Testável**
   - Testes podem mockear middleware em rotas
   - Não precisa mockar construtor
   
5. **Melhor Composição**
   - Middleware pode ser aplicado a múltiplos controllers
   - Exceções ficam explícitas em rotas

---

## 🔐 Configuração de Middleware

### Locais Onde Middleware de UserController Deve Estar

#### Option 1: Todos os Routes Orion (Recomendado)
```php
// routes/api.php

Route::prefix('v1')
    ->middleware(['auth:sanctum', 'throttle:api'])
    ->group(function () {
        Orion::resource('users', UserController::class);
        Orion::resource('services', ServiceController::class);
        // ... outros resources
    });
```

#### Option 2: UserController Específico
```php
// routes/api.php

Route::prefix('v1')->group(function () {
    Route::middleware(['auth:sanctum', 'throttle:api'])
        ->group(function () {
            Orion::resource('users', UserController::class);
        });
    
    // Outros recursos com middleware diferente
    Orion::resource('lookups', LookupController::class); // Público
});
```

#### Option 3: Métodos Específicos
```php
// routes/api.php

Route::prefix('v1')
    ->middleware(['auth:sanctum'])
    ->group(function () {
        // Criar/atualizar/deletar precisa de auth
        Orion::resource('users', UserController::class, [
            'only' => ['store', 'update', 'destroy']
        ]);
    });

// Listar/ver públicos
Orion::resource('users', UserController::class, [
    'only' => ['index', 'show']
]);
```

---

## 🧪 Testando UserController Agora

### Teste de Autenticação (Middleware em Rota)

```php
class UserControllerTest extends TestCase
{
    public function test_unauthenticated_user_cannot_list_users(): void
    {
        // SEM auth, esperamos 401
        $response = $this->get('/api/v1/users');
        
        $response->assertStatus(401);
    }

    public function test_authenticated_user_can_list_users(): void
    {
        $user = User::factory()->create();
        
        // COM auth via token, esperamos 200
        $response = $this->actingAs($user, 'sanctum')
            ->get('/api/v1/users');
        
        $response->assertStatus(200);
    }
}
```

---

## ⚠️ Armadilhas Comuns

### 1. Middleware Ainda em Construtor Mas Não Aplicado

❌ **Erro Comum**:
```php
// routes/api.php
Orion::resource('users', UserController::class);  // Sem middleware

// app/Http/Controllers/Api/UserController.php
public function __construct(protected UserService $userService)
{
    $this->middleware('auth:sanctum');  // Ignora isto!
}
```

✅ **Correto**:
```php
// routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    Orion::resource('users', UserController::class);
});

// app/Http/Controllers/Api/UserController.php
public function __construct(protected readonly UserService $userService) {}
```

### 2. Middleware em Construtor Mas em Rota Também

⚠️ **Redundante (funciona mas é lixo)**:
```php
// routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    Orion::resource('users', UserController::class);
});

// app/Http/Controllers/Api/UserController.php
public function __construct(protected UserService $userService)
{
    $this->middleware('auth:sanctum');  // Duplicado! Roda 2x
}
```

✅ **Correto**:
- Remover middleware do construtor
- Deixar só em rotas

---

## 📋 Checklist de Validação

Após essa mudança, verificar:

- [ ] Routes/api.php tem `middleware(['auth:sanctum'])`?
- [ ] Routes/api.php envolve `Orion::resource('users', ...)`?
- [ ] UserController.php não tem `$this->middleware()` no construtor?
- [ ] Testes de autenticação passam?
- [ ] Endpoints sem auth retornam 401?
- [ ] Endpoints com auth retornam 200/422 (não 401)?

---

## 🔗 Onde Validar

**Arquivo de Rotas**:
```
routes/api.php
```

**Buscar por**:
```bash
grep -n "Orion::resource.*users" routes/api.php
grep -B5 "Orion::resource.*users" routes/api.php | grep middleware
```

---

## 📚 Referências

- **Laravel Middleware**: https://laravel.com/docs/middleware
- **Orion Routes**: https://tailflow.github.io/laravel-orion-docs/guide/installation.html#registering-routes
- **Padrão Consolidado**: `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md`

---

**Status**: ✅ Refatoração concluída  
**Próximo Passo**: Validar middleware em routes/api.php
