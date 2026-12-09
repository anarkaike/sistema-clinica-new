# UserControllerShowTest

**Arquivo Fonte:** `tests/Feature/Api/UserControllerShowTest.php`  
**Tipo:** PHPUnit  
**Status:** Estável  
**Última Atualização:** 27/12/2025  

## Objetivo
Valida o comportamento do endpoint de visualização de usuário (`GET /api/v1/users/{user}`), garantindo o correto retorno dos dados do usuário, validação de permissões e segurança dos dados sensíveis.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `TC-USER-SHOW-001` | Visualização de usuário | Verifica se os detalhes do usuário são retornados corretamente | ✅ |
| `TC-USER-SHOW-002` | Dados sensíveis ocultos | Garante que campos sensíveis como senha não são expostos | ✅ |
| `TC-USER-SHOW-003` | Autenticação obrigatória | Verifica se apenas usuários autenticados podem visualizar usuários | ✅ |
| `TC-USER-SHOW-004` | Usuário não encontrado | Retorna 404 quando o usuário não existe | ✅ |
| `TC-USER-SHOW-005` | Acesso entre tenants | Impede a visualização de usuários de outros businesses | ✅ |
| `TC-USER-SHOW-006` | Formato da resposta | Verifica se a resposta segue o formato JSON:API | ✅ |

## Detalhes Técnicos

### Configuração do Teste
- Utiliza `RefreshDatabase` para garantir isolamento entre testes
- Configura ambiente multi-tenant com `bootTenant()`
- Cria usuário de teste autenticado e usuário alvo
- Configura token de autenticação para requisições à API

### Campos Retornados
- **Campos incluídos**:
  - `id`
  - `name`
  - `email`
  - `phone`
  - `full_name`
  - `cpf`
  - `birth_date`
  - `is_active`
  - `created_at`
  - `updated_at`

- **Campos excluídos (segurança)**:
  - `password`
  - `remember_token`
  - `email_verified_at`

### Validações de Segurança
1. **Autenticação**:
   - Requer token de autenticação válido
   - Retorna 401 para requisições não autenticadas

2. **Autorização**:
   - Verifica se o usuário pertence ao mesmo business
   - Retorna 404 para usuários de outros businesses (security through obscurity)

3. **Dados Sensíveis**:
   - Remove campos sensíveis da resposta
   - Não expõe hashes de senha
   - Não expõe tokens

## Rota Testada
- `GET /api/v1/users/{user}`
  - Headers obrigatórios:
    - `Authorization: Bearer {token}`
    - `X-Business-Id: {business_id}`
  - Parâmetros de URL:
    - `user`: ID do usuário a ser visualizado

## Dependências
- `App\Models\Business`
- `App\Models\User`
- `App\Models\Membership`
- `App\Models\Role`
- `App\Models\MarketVertical`
- `App\Models\Plan`

## Observações
- O teste verifica o isolamento de dados entre diferentes tenants
- A resposta segue o padrão JSON:API
- Apenas usuários do mesmo business podem visualizar os dados
- Campos sensíveis são removidos da resposta

## Melhorias Futuras
1. Adicionar testes para campos adicionais de perfil
2. Testar diferentes níveis de permissão (roles)
3. Adicionar testes para relacionamentos (quando aplicável)
4. Testar cache de resposta
5. Verificar headers de controle de cache
