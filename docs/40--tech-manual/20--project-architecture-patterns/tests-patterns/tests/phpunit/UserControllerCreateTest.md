# UserControllerCreateTest

**Arquivo Fonte:** `tests/Feature/Api/UserControllerCreateTest.php`  
**Tipo:** PHPUnit  
**Status:** Estável  
**Última Atualização:** 27/12/2025  

## Objetivo
Valida o comportamento do endpoint de criação de usuários (`POST /api/v1/users`), garantindo a correta validação de dados, criação de usuários e associação com empresas (businesses) através de memberships.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `TC-USER-CREATE-001` | Criação com dados válidos | Verifica se um usuário é criado corretamente com todos os campos obrigatórios | ✅ |
| `TC-USER-CREATE-002` | Autenticação obrigatória | Garante que apenas usuários autenticados podem criar usuários | ✅ |
| `TC-USER-CREATE-003` | Validação de campos obrigatórios | Verifica se os campos obrigatórios são validados | ✅ |
| `TC-USER-CREATE-004` | Formato de e-mail | Valida se o formato do e-mail é verificado | ✅ |
| `TC-USER-CREATE-005` | Unicidade de e-mail | Impede a criação de usuários com e-mail duplicado | ✅ |
| `TC-USER-CREATE-006` | Tamanho mínimo de senha | Garante que a senha tenha pelo menos 8 caracteres | ✅ |
| `TC-USER-CREATE-007` | Formato de CPF | Valida o formato do CPF (11 dígitos) | ✅ |
| `TC-USER-CREATE-008` | Unicidade de CPF | Impede a criação de usuários com CPF duplicado | ✅ |
| `TC-USER-CREATE-009` | Campos opcionais | Verifica se os campos opcionais são salvos corretamente | ✅ |
| `TC-USER-CREATE-010` | Criação de Membership | Garante que uma membership é criada automaticamente para o business atual | ✅ |

## Detalhes Técnicos

### Configuração do Teste
- Utiliza `RefreshDatabase` para garantir isolamento entre testes
- Configura ambiente multi-tenant com `bootTenant()`
- Cria dados de teste (business, usuário autenticado, role, etc.)
- Configura token de autenticação para requisições à API

### Asserções Principais
1. **Criação Básica**:
   - Verifica resposta 201 (Created)
   - Confirma que o usuário foi salvo no banco de dados
   - Verifica se a senha foi hasheada corretamente

2. **Validações**:
   - Campos obrigatórios (name, email, password)
   - Formato de e-mail válido
   - Unicidade de e-mail
   - Tamanho mínimo de senha (8 caracteres)
   - Formato de CPF (11 dígitos)
   - Unicidade de CPF

3. **Campos Opcionais**:
   - full_name
   - phone
   - cpf
   - birth_date
   - is_active

4. **Membership Automática**:
   - Verifica se uma membership é criada automaticamente
   - Associa o usuário ao business atual

## Rota Testada
- `POST /api/v1/users`
  - Headers:
    - `Authorization: Bearer {token}`
    - `X-Business-Id: {business_id}`
  - Parâmetros (obrigatórios):
    - `name`: Nome do usuário
    - `email`: E-mail único do usuário
    - `password`: Senha (mínimo 8 caracteres)
  - Parâmetros (opcionais):
    - `full_name`: Nome completo
    - `phone`: Telefone
    - `cpf`: CPF (11 dígitos)
- `birth_date`: Data de nascimento (ex.: 1994-07-19)
    - `is_active`: Status do usuário (boolean)

## Dependências
- `App\Models\Business`
- `App\Models\User`
- `App\Models\Membership`
- `App\Models\Role`
- `App\Models\MarketVertical`
- `App\Models\Plan`
- `Illuminate\Support\Facades\Hash`

## Observações
- O teste utiliza um método `bootTenant()` para configurar o ambiente de teste com um tenant (business) válido
- A senha é hasheada antes de ser armazenada no banco de dados
- O CPF é armazenado sem formatação (apenas números)
- A criação de membership é feita através de um Observer

## Melhorias Futuras
1. Adicionar testes para campos adicionais de perfil
2. Testar permissões baseadas em roles
3. Adicionar validação de formato de telefone
4. Testar cenários de inativação de usuário
5. Adicionar testes para upload de foto de perfil
