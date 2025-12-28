# ListUsers.spec.ts

**Arquivo Fonte:** `resources/js/modules/users/ui/__tests__/ListUsers.spec.ts`
**Tipo:** Vitest
**Status:** Estável

## Objetivo
Validar o comportamento visual e lógico do componente de listagem de usuários (`ListUsers.vue`).

## Cenários Cobertos (Test Cases)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `LST-UI-01` | Renderização Básica | Verifica se o componente renderiza o nome do usuário corretamente a partir da store. | ✅ |
| `LST-UI-02` | Formatação de Subtítulo | Confirma se o cargo, email e telefone são exibidos formatados (ex: "Operador • email • telefone"). | ✅ |

## Observações
- O teste utiliza `pinia` e `useUsersCatalog`.
- Mocka dados complexos de `membership` já que o usuário não tem `business_id` direto.
