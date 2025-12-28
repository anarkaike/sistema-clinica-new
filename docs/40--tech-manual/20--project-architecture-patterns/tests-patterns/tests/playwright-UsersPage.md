# UsersPage.ts (Page Object)

**Arquivo Fonte:** `tests/playwright/page-objects/UsersPage.ts`
**Tipo:** Playwright (Page Object Model)
**Status:** Estável

## Objetivo
Fornecer abstração para interações com a página de usuários nos testes E2E.

## Métodos Mapeados

- Navegação para a página.
- Interação com formulários de criação/edição.
- Verificação de listagem.

## Testes Relacionados
Este Page Object é utilizado por:
- `tests/playwright/pages/pages-navigation.spec.ts`: Testes de fumaça de navegação.
- `tests/playwright/lookups/lookup-components.spec.ts`: Testes de componentes de lookup.

## Cenários Cobertos (Indiretos)

| ID | Cenário | Descrição | Status |
|:---|:---|:---|:---|
| `NAV-E2E-01` | Acesso à Página | Verifica se a página carrega sem erros 500. | ✅ |
