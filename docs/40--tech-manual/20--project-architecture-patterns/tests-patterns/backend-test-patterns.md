---
title: Backend Test Patterns
subtitle: Padrões de Testes PHPUnit
description: Guia completo para testes backend com PHPUnit, setup de tenants e coverage.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Test Patterns](README.md) > Backend Test Patterns

# 🐘 Backend Test Patterns - PHPUnit

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Guia de Adição de Entidades](../../40--entities/00--getting-started.md) - Para criar testes de novas entidades
> - [Multi-Tenancy](../backend-patterns/multi-tenancy.md) - Testes de isolamento
> - [Services Coverage](../tests-patterns/services-coverage-plan.md) - Plano de cobertura

## Visão Geral

O projeto usa **PHPUnit** para testes backend. Todos os testes devem seguir padrões consistentes para garantir qualidade, manutenibilidade e cobertura adequada.

### Estrutura de Testes

```
tests/
├── Feature/          # Testes de integração/feature
│   ├── Api/         # Testes de controllers API
│   └── ...          # Outros testes de feature
└── Unit/            # Testes unitários
    └── ...          # Testes de classes isoladas
```

## Configuração Base

### TestCase Base

Todos os testes herdam de `Tests\TestCase`:

```php
<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase; // Limpa banco entre testes
}
```

### Traits Comuns

#### RefreshDatabase

Limpa e recria o banco de dados entre testes:

```php
use RefreshDatabase;
```

**Uso:** Sempre use em testes que modificam o banco.

## Padrões de Testes Feature

### Setup Multi-Tenant

Para testes que envolvem multi-tenancy, use helper `bootTenant()`:

```php
protected function bootTenant(): array
{
    $mv = MarketVertical::factory()->create();
    $plan = Plan::factory()->create();
    $b1 = Business::factory()->create([
        'market_vertical_id' => $mv->market_vertical_id,
        'plan_id' => $plan->plan_id
    ]);
    $b2 = Business::factory()->create([
        'market_vertical_id' => $mv->market_vertical_id,
        'plan_id' => $plan->plan_id
    ]);
    $user = User::factory()->create();
    $role = Role::factory()->create();
    
    Membership::factory()->create([
        'user_id' => $user->id,
        'business_id' => $b1->business_id,
        'role_id' => $role->role_id,
        'business_unit_id' => null
    ]);
    
    $token = $user->createToken('test')->plainTextToken;
    
    return compact('mv', 'plan', 'b1', 'b2', 'user', 'role', 'token');
}
```

### Headers de Autenticação

Sempre inclua headers necessários:

```php
$response = $this->withHeader('Authorization', 'Bearer ' . $token)
    ->withHeader('X-Business-Id', (string) $businessId)
    ->getJson('/api/v1/services');
```

**Headers obrigatórios:**
- `Authorization: Bearer {token}` - Token Sanctum
- `X-Business-Id: {id}` - Contexto de tenant

### Testes CRUD

#### Create

```php
public function test_create_requires_auth_and_succeeds_with_membership()
{
    $ctx = $this->bootTenant();
    $payload = [
        'business_id' => $ctx['b1']->business_id,
        'name' => 'Novo Serviço',
        'description' => 'Descrição',
        'duration_minutes' => 60,
        'price' => 100.0,
        // ... outros campos obrigatórios
    ];
    
    // Testa sem autenticação
    $unauth = $this->postJson('/api/v1/services', $payload);
    $unauth->assertStatus(401);
    
    // Testa com autenticação
    $auth = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->postJson('/api/v1/services', $payload);
    $auth->assertStatus(201);
    $this->assertSame($ctx['b1']->business_id, (int) $auth->json('data.business_id'));
}
```

#### Read (List)

```php
public function test_list_returns_only_tenant_services()
{
    $ctx = $this->bootTenant();
    
    // Cria serviços em diferentes tenants
    Service::factory()->create(['business_id' => $ctx['b1']->business_id]);
    Service::factory()->create(['business_id' => $ctx['b1']->business_id]);
    Service::factory()->create(['business_id' => $ctx['b2']->business_id]);
    
    $response = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->getJson('/api/v1/services');
    
    $response->assertStatus(200);
    $data = $response->json('data');
    
    // Deve retornar apenas serviços do tenant b1
    $this->assertCount(2, $data);
    foreach ($data as $service) {
        $this->assertSame($ctx['b1']->business_id, $service['business_id']);
    }
}
```

#### Update

```php
public function test_update_requires_membership_same_business()
{
    $ctx = $this->bootTenant();
    $s1 = Service::factory()->create([
        'business_id' => $ctx['b1']->business_id,
        'name' => 'A'
    ]);
    $s2 = Service::factory()->create([
        'business_id' => $ctx['b2']->business_id,
        'name' => 'B'
    ]);
    
    $payload = [
        'business_id' => $ctx['b1']->business_id,
        'name' => 'A-Edit',
        // ... outros campos
    ];
    
    // Update próprio tenant - deve funcionar
    $ok = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->putJson('/api/v1/services/' . $s1->service_id, $payload);
    $ok->assertStatus(200);
    
    // Update outro tenant - deve falhar
    $payload2 = $payload;
    $payload2['business_id'] = $ctx['b2']->business_id;
    $forbidden = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b2']->business_id)
        ->putJson('/api/v1/services/' . $s2->service_id, $payload2);
    $forbidden->assertStatus(403);
}
```

#### Delete

```php
public function test_delete_requires_membership()
{
    $ctx = $this->bootTenant();
    $s1 = Service::factory()->create([
        'business_id' => $ctx['b1']->business_id
    ]);
    $s2 = Service::factory()->create([
        'business_id' => $ctx['b2']->business_id
    ]);
    
    // Delete próprio tenant - deve funcionar
    $ok = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->deleteJson('/api/v1/services/' . $s1->service_id);
    $ok->assertStatus(200);
    
    // Delete outro tenant - deve falhar
    $forbidden = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b2']->business_id)
        ->deleteJson('/api/v1/services/' . $s2->service_id);
    $forbidden->assertStatus(403);
}
```

### Testes de Autorização Cross-Tenant

#### Regra: 404 vs 403

Sempre retornar `404` (não encontrado) em vez de `403` (proibido) para recursos de outro tenant:

```php
public function test_cross_tenant_returns_404_not_403()
{
    $ctx = $this->bootTenant();
    $s2 = Service::factory()->create([
        'business_id' => $ctx['b2']->business_id
    ]);
    
    // Tentar acessar recurso de outro tenant
    $response = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->getJson('/api/v1/services/' . $s2->service_id);
    
    // Deve retornar 404, não 403 (esconde existência)
    $response->assertStatus(404);
}
```

### Testes de Sync Delta

```php
public function test_sync_returns_changed_and_deleted()
{
    $ctx = $this->bootTenant();
    
    // Cria serviços
    $s1 = Service::factory()->create([
        'business_id' => $ctx['b1']->business_id,
        'updated_at' => now()->subHour()
    ]);
    $s2 = Service::factory()->create([
        'business_id' => $ctx['b1']->business_id,
        'updated_at' => now()->subMinute()
    ]);
    
    // Atualiza um serviço
    $s1->update(['name' => 'Updated']);
    
    // Sync desde 30 minutos atrás
    $since = now()->subMinutes(30)->toIso8601String();
    $response = $this->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->getJson('/api/v1/services/sync?business_id=' . $ctx['b1']->business_id . '&updated_since=' . $since);
    
    $response->assertStatus(200);
    $data = $response->json();
    
    // Deve retornar apenas serviços modificados
    $this->assertArrayHasKey('changed', $data);
    $this->assertArrayHasKey('deleted', $data);
    $this->assertArrayHasKey('serverTime', $data);
    
    $changedIds = array_column($data['changed'], 'id');
    $this->assertContains($s1->service_id, $changedIds);
    $this->assertNotContains($s2->service_id, $changedIds);
}
```

### Testes de Validação

```php
public function test_validation_requires_business_id()
{
    $ctx = $this->bootTenant();
    $payload = [
        'name' => 'Serviço',
        // business_id faltando
    ];
    
    $response = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->postJson('/api/v1/services', $payload);
    
    $response->assertStatus(422);
    $response->assertJsonValidationErrors(['business_id']);
}
```

### Testes de Busca e Filtros

```php
public function test_search_filters_by_term()
{
    $ctx = $this->bootTenant();
    
    Service::factory()->create([
        'business_id' => $ctx['b1']->business_id,
        'name' => 'Massagem Relaxante'
    ]);
    Service::factory()->create([
        'business_id' => $ctx['b1']->business_id,
        'name' => 'Limpeza de Pele'
    ]);
    
    $response = $this->withHeader('Authorization', 'Bearer ' . $ctx['token'])
        ->withHeader('X-Business-Id', (string) $ctx['b1']->business_id)
        ->getJson('/api/v1/services?search=massagem');
    
    $response->assertStatus(200);
    $data = $response->json('data');
    
    $this->assertCount(1, $data);
    $this->assertStringContainsString('Massagem', $data[0]['name']);
}
```

## Padrões de Testes Unitários

### Testes de Models

```php
<?php

namespace Tests\Unit;

use App\Models\Service;
use Tests\TestCase;

class ServiceModelTest extends TestCase
{
    public function test_scope_for_business_filters_correctly()
    {
        $b1 = Business::factory()->create();
        $b2 = Business::factory()->create();
        
        Service::factory()->create(['business_id' => $b1->business_id]);
        Service::factory()->create(['business_id' => $b1->business_id]);
        Service::factory()->create(['business_id' => $b2->business_id]);
        
        $services = Service::forBusiness($b1->business_id)->get();
        
        $this->assertCount(2, $services);
        foreach ($services as $service) {
            $this->assertSame($b1->business_id, $service->business_id);
        }
    }
    
    public function test_scope_search_filters_by_name()
    {
        Service::factory()->create(['name' => 'Massagem']);
        Service::factory()->create(['name' => 'Limpeza']);
        
        $results = Service::search('massagem')->get();
        
        $this->assertCount(1, $results);
        $this->assertStringContainsString('Massagem', $results->first()->name);
    }
}
```

### Testes de Services

```php
<?php

namespace Tests\Unit;

use App\Services\TenantContext;
use Illuminate\Http\Request;
use Tests\TestCase;

class TenantContextTest extends TestCase
{
    public function test_extracts_business_id_from_header()
    {
        $request = Request::create('/test', 'GET', [], [], [], [
            'HTTP_X_BUSINESS_ID' => '123'
        ]);
        
        $ctx = TenantContext::fromRequest($request);
        
        $this->assertSame(123, $ctx->businessId());
    }
    
    public function test_falls_back_to_session()
    {
        $request = Request::create('/test', 'GET');
        $request->session()->put('business_id', 456);
        
        $ctx = TenantContext::fromRequest($request);
        
        $this->assertSame(456, $ctx->businessId());
    }
}
```

## Helpers e Utilities

### Criando Factories para Testes

Quando factories não têm campos necessários:

```php
// Criar membership diretamente via DB quando factory não suporta
DB::table('memberships')->insert([
    'user_id' => $user->id,
    'business_id' => $business->business_id,
    'role_id' => $role->role_id,
    'status' => 'active',
    'created_at' => now(),
    'updated_at' => now(),
]);
```

### Mock de HTTP Requests

Para testes de integrações externas:

```php
use Illuminate\Support\Facades\Http;

public function test_evolution_api_retry()
{
    Http::fakeSequence()
        ->push(['error' => 'Internal Server Error'], 500)
        ->push(['success' => true], 200);
    
    // Testa retry
    $service = new EvolutionService();
    $result = $service->sendMessage(...);
    
    $this->assertTrue($result['success']);
    Http::assertSentCount(2); // Primeira falhou, segunda sucedeu
}
```

## Cobertura de Testes

### O que Testar

#### ✅ Deve Testar

1. **Happy paths**: Fluxos principais funcionando
2. **Failure paths**: Erros e validações
3. **Edge cases**: Casos limites e especiais
4. **Autorização**: Cross-tenant, permissões
5. **Validação**: Campos obrigatórios, tipos, regras
6. **Multi-tenancy**: Isolamento de dados

#### ⚠️ Não Precisa Testar

1. **Framework**: Laravel, Orion já testados
2. **Bibliotecas**: Dependências externas
3. **Código trivial**: Getters/setters simples

### Metas de Cobertura

#### Por Camada

| Camada | Meta Mínima | Meta Ideal | Justificativa |
|--------|-------------|-----------|---------------|
| **Controllers** | 80%+ | 90%+ | Happy paths, erros, autorização |
| **Models** | 70%+ | 80%+ | Scopes, métodos customizados, relacionamentos |
| **Services** | 90%+ | 95%+ | Lógica de negócio crítica |
| **Policies** | 100% | 100% | Segurança e autorização |
| **Repositories** | 80%+ | 90%+ | Métodos de acesso a dados |
| **Observers** | 70%+ | 80%+ | Side effects e lógica automática |

#### O que Conta para Cobertura

**✅ Conta para Cobertura:**
- Linhas executadas durante testes
- Branches (if/else, switch)
- Métodos públicos e protegidos
- Edge cases e erros

**⚠️ Não Conta (mas deve testar):**
- Métodos privados (testar via públicos)
- Getters/Setters simples
- Métodos de framework (Eloquent, etc.)

#### Cobertura por Tipo de Teste

**Feature Tests:**
- Foco em fluxos completos
- Testam integração entre camadas
- Meta: 80%+ de cobertura de Controllers

**Unit Tests:**
- Foco em lógica isolada
- Testam Services, Models, Helpers
- Meta: 90%+ de cobertura de Services

#### Ferramentas de Cobertura

**PHPUnit Coverage:**
```bash
# Gerar relatório de cobertura
php artisan test --coverage

# Com limite mínimo
php artisan test --coverage --min=80

# HTML report
php artisan test --coverage-html coverage/
```

**Configuração:**
```xml
<!-- phpunit.xml -->
<coverage>
    <report>
        <html outputDirectory="coverage"/>
        <text outputFile="php://stdout"/>
    </report>
</coverage>
```

#### Monitoramento de Cobertura

**Checklist de Revisão:**
- [ ] Cobertura mantida ou aumentada após mudanças
- [ ] Novos Services têm testes antes de merge
- [ ] Novos Controllers têm testes de CRUD e autorização
- [ ] Policies têm 100% de cobertura

**CI/CD:**
- Falhar build se cobertura diminuir
- Alertar se cobertura abaixo da meta
- Gerar relatório de cobertura em cada PR

## Boas Práticas

### 1. Nomes Descritivos

✅ **Bom:**
```php
public function test_create_requires_auth_and_succeeds_with_membership()
```

❌ **Ruim:**
```php
public function test_create()
```

### 2. Um Assert por Conceito

✅ **Bom:**
```php
$response->assertStatus(201);
$this->assertSame($businessId, $response->json('data.business_id'));
$this->assertNotNull($response->json('data.created_at'));
```

❌ **Ruim:**
```php
// Múltiplos conceitos em um assert
$this->assertTrue(
    $response->status() === 201 && 
    $response->json('data.business_id') === $businessId
);
```

### 3. Setup Reutilizável

✅ **Bom:**
```php
protected function bootTenant(): array
{
    // Setup reutilizável
}
```

### 4. Limpar Entre Testes

✅ **Bom:**
```php
use RefreshDatabase; // Limpa banco entre testes
```

### 5. Testar Comportamento, Não Implementação

✅ **Bom:**
```php
// Testa que filtro funciona
$services = Service::forBusiness($businessId)->get();
$this->assertCount(2, $services);
```

❌ **Ruim:**
```php
// Testa implementação interna
$this->assertTrue($query->wheres[0]['column'] === 'business_id');
```

## Executando Testes

### Todos os Testes

```bash
php artisan test
```

### Arquivo Específico

```bash
php artisan test tests/Feature/ServicesCrudAuthorizationTest.php
```

### Filtro por Nome

```bash
php artisan test --filter=test_create_requires_auth
```

### Com Cobertura

```bash
php artisan test --coverage
```

## Troubleshooting

### Problema: Testes Falhando por Dados Existentes

**Causa:** Banco não limpo entre testes

**Solução:**
```php
use RefreshDatabase; // Adicionar trait
```

### Problema: 401 em Testes Autenticados

**Causa:** Token não criado ou header não enviado

**Solução:**
```php
$token = $user->createToken('test')->plainTextToken;
$response = $this->withHeader('Authorization', 'Bearer ' . $token)
    ->getJson('/api/v1/services');
```

### Problema: 403 em Recursos Próprios

**Causa:** Header `X-Business-Id` não enviado ou incorreto

**Solução:**
```php
->withHeader('X-Business-Id', (string) $businessId)
```

## Referências

- **TestCase Base**: `tests/TestCase.php`
- **Exemplos**: 
  - `tests/Feature/ServicesCrudAuthorizationTest.php`
  - `tests/Feature/ServicesSyncTest.php`
  - `tests/Feature/UsersSyncTest.php`

---

**Última atualização**: 2025-01-XX
