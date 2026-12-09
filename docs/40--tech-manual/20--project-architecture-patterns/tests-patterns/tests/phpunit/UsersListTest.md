# UsersListTest

**Arquivo Fonte:** `tests/Feature/UsersListTest.php`  
**Tipo:** PHPUnit  
**Status:** Estável  
**Última Atualização:** 27/12/2025  

## Objetivo
Valida o comportamento da listagem de usuários (`GET /api/v1/users`), garantindo a correta filtragem por business_id e busca textual, além de verificar o isolamento de dados entre diferentes tenants.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `TC-USERS-LIST-001` | Filtro por business_id | Verifica se apenas usuários do business especificado são retornados | ✅ |
| `TC-USERS-LIST-002` | Filtro por business_id + busca | Valida a busca textual (case-insensitive) dentro do escopo do business | ✅ (exceto SQLite) |
| `TC-USERS-LIST-003` | Isolamento entre tenants | Garante que usuários de outros businesses não sejam visíveis | ✅ |

## Detalhes Técnicos

### Configuração do Teste
- Utiliza `RefreshDatabase` para garantir isolamento entre testes
- Configura múltiplos businesses e usuários
- Cria membros (memberships) para associar usuários a businesses
- Configura token de autenticação para requisições à API

### Parâmetros de Filtro
1. **business_id (obrigatório)**
   - Filtra usuários por business
   - Retorna apenas usuários associados ao business especificado
   - Exemplo: `/api/v1/users?business_id=1`

2. **search (opcional)**
   - Busca textual (case-insensitive)
   - Aplica a busca apenas aos usuários do business especificado
   - Exemplo: `/api/v1/users?business_id=1&search=Ana`
   - **Observação**: Não suportado no SQLite (teste condicional)

### Estrutura da Resposta
```json
{
  "data": [
    {
      "id": 1,
      "name": "Nome do Usuário",
      "email": "email@exemplo.com",
      "created_at": "2025-12-27T00:00:00.000000Z",
      "updated_at": "2025-12-27T00:00:00.000000Z"
    }
  ],
  "links": {
    "first": "http://localhost/api/v1/users?page=1",
    "last": "http://localhost/api/v1/users?page=1",
    "prev": null,
    "next": null
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 1,
    "path": "http://localhost/api/v1/users",
    "per_page": 15,
    "to": 1,
    "total": 1
  }
}
```

## Dependências
- `App\Models\Business`
- `App\Models\User`
- `App\Models\Membership`
- `App\Models\Role`
- `App\Models\MarketVertical`
- `App\Models\Plan`

## Observações
- A busca textual não é suportada no SQLite (teste condicional)
- O filtro por `business_id` é obrigatório
- A paginação é habilitada por padrão
- Apenas usuários ativos são retornados (soft delete)
- Os resultados são ordenados por nome por padrão

## Melhorias Futuras
1. Adicionar suporte a ordenação personalizada
2. Implementar filtros adicionais (status, função, etc.)
3. Adicionar suporte a busca avançada (AND/OR)
4. Implementar cache de consultas frequentes
5. Adicionar filtro por data de criação/atualização
6. Implementar suporte a busca por campos específicos (ex: email, telefone)
7. Adicionar testes de desempenho para grandes volumes de dados

## Exemplo de Uso
```php
// Listar usuários de um business específico
$response = $this->withHeader('Authorization', 'Bearer '.$token)
    ->getJson('/api/v1/users?business_id=1');

// Buscar usuários por nome/email dentro de um business
if (config('database.default') !== 'sqlite') {
    $response = $this->withHeader('Authorization', 'Bearer '.$token)
        ->getJson('/api/v1/users?business_id=1&search=Ana');
}
```

## Considerações de Segurança
- Requer autenticação
- Apenas usuários com permissão podem listar usuários
- O filtro por business_id é validado contra as permissões do usuário autenticado
- Dados sensíveis (como senhas) não são retornados na listagem
