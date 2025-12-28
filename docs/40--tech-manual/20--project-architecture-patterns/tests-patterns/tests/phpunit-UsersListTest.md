# UsersListTest

**Arquivo Fonte:** `tests/Feature/UsersListTest.php`
**Tipo:** PHPUnit
**Status:** Estável

## Objetivo
Validar a listagem de usuários via API, garantindo que os filtros de isolamento por `business_id` e busca textual funcionem corretamente.

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `LST-API-01` | Filtro por Business ID | Garante que a API retorne apenas usuários pertencentes ao `business_id` solicitado. | ✅ |
| `LST-API-02` | Busca Textual | Verifica se o parâmetro `search` filtra os resultados pelo nome do usuário (se suportado pelo driver de BD). | ✅ |
| `LST-API-03` | Autenticação | (Implícito) O teste configura um token Bearer, validando indiretamente que a rota é protegida. | ✅ |

## Observações
- O teste utiliza `RefreshDatabase`.
- Cria massa de dados com múltiplos businesses e usuários para verificar vazamento de dados entre tenants.
