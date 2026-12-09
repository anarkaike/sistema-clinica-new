# UsersAuthorizationTest

**Arquivo Fonte:** `tests/Feature/UsersAuthorizationTest.php`  
**Tipo:** PHPUnit  
**Status:** Estável  
**Última Atualização:** 27/12/2025  

## Objetivo
Valida os requisitos de autenticação e autorização para as rotas de usuários, garantindo que apenas usuários autenticados possam acessar os recursos e que o escopo de tenant seja respeitado.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `TC-USERS-AUTH-001` | Acesso não autenticado | Verifica se rotas de usuários exigem autenticação | ✅ |
| `TC-USERS-AUTH-002` | Escopo de tenant | Garante que usuários só vejam usuários do mesmo tenant (business) | ✅ |
| `TC-USERS-AUTH-003` | Isolamento de dados | Verifica se usuários de outros tenants não são visíveis | ✅ |

## Detalhes Técnicos

### Requisitos de Autenticação
- Todas as rotas de usuários exigem token de autenticação
- Token deve ser enviado no header `Authorization: Bearer {token}`
- O header `X-Business-Id` é usado para definir o escopo do tenant

### Cenários de Teste

#### 1. Acesso não autenticado
- **Rota:** `GET /api/v1/users`
- **Comportamento esperado:**
  - Retorna status `401 Unauthorized`
  - Não retorna dados de usuários

#### 2. Acesso autenticado com escopo de tenant
- **Rota:** `GET /api/v1/users?X-Business-Id={business_id}`
- **Comportamento esperado:**
  - Retorna status `200 OK`
  - Retorna apenas usuários do business especificado
  - Inclui metadados de paginação

#### 3. Isolamento entre tenants
- **Cenário:** Usuário autenticado tenta acessar usuários de outro tenant
- **Comportamento esperado:**
  - Apenas usuários do business autenticado são retornados
  - Usuários de outros businesses não são incluídos nos resultados

## Estrutura dos Dados de Teste

```php
// Configuração do ambiente de teste
$marketVertical = MarketVertical::factory()->create();
$plan = Plan::factory()->create();

// Criação de businesses (tenants)
$business1 = Business::factory()->create([
    'market_vertical_id' => $marketVertical->market_vertical_id,
    'plan_id' => $plan->plan_id
]);

$business2 = Business::factory()->create([
    'market_vertical_id' => $marketVertical->market_vertical_id,
    'plan_id' => $plan->plan_id
]);

// Criação de usuários e associações
$role = Role::factory()->create();

// Usuário autenticado
$authenticatedUser = User::factory()->create();
Membership::create([
    'user_id' => $authenticatedUser->id,
    'business_id' => $business1->business_id,
    'role_id' => $role->role_id
]);

// Usuários de teste
$user1 = User::factory()->create(['name' => 'Ana']);
Membership::create([
    'user_id' => $user1->id,
    'business_id' => $business1->business_id,
    'role_id' => $role->role_id
]);

$user2 = User::factory()->create(['name' => 'Bruno']);
Membership::create([
    'user_id' => $user2->id,
    'business_id' => $business2->business_id,
    'role_id' => $role->role_id
]);
```

## Dependências
- `App\Models\Business`
- `App\Models\User`
- `App\Models\Membership`
- `App\Models\Role`
- `App\Models\MarketVertical`
- `App\Models\Plan`
- `Illuminate\Foundation\Testing\RefreshDatabase`

## Observações
- Utiliza `RefreshDatabase` para garantir isolamento entre testes
- Configura múltiplos tenants para testar isolamento
- Verifica tanto a presença quanto a ausência de usuários nos resultados
- Testa tanto a autenticação quanto a autorização

## Melhorias Futuras
1. Adicionar testes para diferentes níveis de permissão
2. Testar cenários de usuários com múltiplas associações
3. Validar comportamento com soft delete
4. Adicionar testes de desempenho para grandes volumes de usuários
5. Implementar testes para cenários de concorrência
6. Validar cache de autorização
7. Testar expiração de tokens

## Exemplo de Uso

```php
// Teste de autenticação
public function test_requires_authentication()
{
    $response = $this->getJson('/api/v1/users');
    $response->assertStatus(401);
}

// Teste de escopo de tenant
public function test_tenant_scoping()
{
    // Configuração do ambiente...
    
    $token = $authenticatedUser->createToken('api')->plainTextToken;
    
    $response = $this->withHeader('Authorization', 'Bearer '.$token)
        ->getJson('/api/v1/users?X-Business-Id='.$business1->business_id);
        
    $response->assertStatus(200);
    $ids = collect($response->json('data'))->pluck('id')->all();
    
    $this->assertContains($user1->id, $ids);
    $this->assertNotContains($user2->id, $ids);
}
```
