# UserControllerCreateTest

**Arquivo Fonte:** `tests/Feature/Api/UserControllerCreateTest.php`
**Tipo:** PHPUnit
**Status:** Estável

## Objetivo
Validar o endpoint de criação de usuários (`POST /api/v1/users`), cobrindo sucesso, validação e autenticação.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `CRT-API-01` | Criação com Sucesso | Envia payload válido e verifica status 201, dados retornados e persistência no banco. | ✅ |
| `CRT-API-02` | Autenticação Obrigatória | Tenta criar sem token e espera status 401. | ✅ |
| `CRT-API-03` | Campos Obrigatórios | Envia payload vazio e verifica erros de validação (422) para `name`, `email`, `password`. | ✅ |
| `CRT-API-04` | Formato de Email | Envia email inválido e espera erro de validação. | ✅ |
| `CRT-API-05` | Email Único | (Verificar se implementado) Tenta criar usuário com email já existente. | ⚠️ |

## Observações
- Testa também se a senha é salva como hash (`Hash::check`).
- Verifica a injeção correta do `business_id` via header ou contexto.
