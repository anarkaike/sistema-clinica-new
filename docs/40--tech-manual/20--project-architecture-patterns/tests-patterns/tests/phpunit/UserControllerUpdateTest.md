# UserControllerUpdateTest

**Arquivo Fonte:** `tests/Feature/Api/UserControllerUpdateTest.php`  
**Tipo:** PHPUnit  
**Status:** Estável  
**Última Atualização:** 27/12/2025  

## Objetivo
Valida o comportamento do endpoint de atualização de usuário (`PATCH /api/v1/users/{user}`), garantindo a correta atualização dos dados, validações de segurança e integridade dos dados.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `TC-USER-UPDATE-001` | Atualização de nome | Verifica se o nome do usuário é atualizado corretamente | ✅ |
| `TC-USER-UPDATE-002` | Atualização de e-mail | Valida a alteração do endereço de e-mail | ✅ |
| `TC-USER-UPDATE-003` | Validação de e-mail único | Impede a atualização para um e-mail já em uso | ✅ |
| `TC-USER-UPDATE-004` | Manter mesmo e-mail | Permite manter o mesmo e-mail durante a atualização | ✅ |
| `TC-USER-UPDATE-005` | Atualização de senha | Verifica se a senha é atualizada e hasheada corretamente | ✅ |
| `TC-USER-UPDATE-006` | Atualização de campos opcionais | Valida a atualização de campos como full_name, phone, cpf, etc. | ✅ |
| `TC-USER-UPDATE-007` | Autenticação obrigatória | Garante que apenas usuários autenticados possam atualizar | ✅ |
| `TC-USER-UPDATE-008` | Usuário não encontrado | Retorna 404 ao tentar atualizar usuário inexistente | ✅ |
| `TC-USER-UPDATE-009` | Isolamento entre tenants | Impede a atualização de usuários de outros businesses | ✅ |
| `TC-USER-UPDATE-010` | Validação de CPF único | Impede a atualização para um CPF já em uso | ✅ |

## Detalhes Técnicos

### Campos Atualizáveis
- **Obrigatórios**:
  - `name` (deve ser fornecido em todas as requisições)
  
- **Opcionais**:
  - `email` (único por usuário)
  - `password` (mínimo 8 caracteres)
  - `full_name`
  - `phone`
  - `cpf` (único por usuário, 11 dígitos)
  - `birth_date` (formato YYYY-MM-DD)
  - `is_active` (boolean)

### Validações Específicas
1. **E-mail**:
   - Formato válido
   - Único no sistema (exceto para o próprio usuário)

2. **Senha**:
   - Mínimo de 8 caracteres
   - Armazenada com hash
   - Opcional na atualização

3. **CPF**:
   - Formato de 11 dígitos
   - Único no sistema (exceto para o próprio usuário)

4. **Permissões**:
   - Apenas usuários autenticados podem atualizar
   - Apenas usuários do mesmo business podem ser atualizados
   - Retorna 404 para usuários de outros businesses (security through obscurity)

## Rota Testada
- `PATCH /api/v1/users/{user}`
  - Headers obrigatórios:
    - `Authorization: Bearer {token}`
    - `X-Business-Id: {business_id}`
  - Parâmetros de URL:
    - `user`: ID do usuário a ser atualizado
  - Corpo (JSON):
    ```json
    {
      "name": "Nome Obrigatório",
      "email": "novo@email.com",
      "password": "nova_senha123",
      "full_name": "Nome Completo",
      "phone": "+5511999999999",
      "cpf": "12345678901",
      "birth_date": "1990-01-01",
      "is_active": true
    }
    ```

## Dependências
- `App\Models\Business`
- `App\Models\User`
- `App\Models\Membership`
- `App\Models\Role`
- `App\Models\MarketVertical`
- `App\Models\Plan`
- `Illuminate\Support\Facades\Hash`

## Observações
- O campo `name` é sempre obrigatório em atualizações
- A senha é hasheada antes de ser armazenada
- O CPF é armazenado sem formatação (apenas números)
- O isolamento entre tenants é garantido pelo middleware de autenticação
- Campos não fornecidos mantêm seus valores atuais (patch parcial)

## Melhorias Futuras
1. Adicionar validação de formato de telefone
2. Implementar confirmação de e-mail após alteração
3. Adicionar validação de força da senha
4. Implementar histórico de alterações
5. Adicionar suporte para upload de foto de perfil
6. Testar atualização de campos adicionais de perfil
7. Implementar validação de CPF real (dígitos verificadores)