# Padrões de Testes

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

## 📂 Visão Geral

Estratégia de qualidade e testes automatizados do sistema. Utilizamos uma pirâmide de testes que inclui testes unitários, de integração (feature) e ponta-a-ponta (E2E).

## 📑 Índice de Padrões

| Arquivo | Descrição |
|:--- |:--- |
| **[Backend Patterns](./backend-test-patterns.md)** | Padrões para testes PHPUnit (Feature e Unit), incluindo setup de tenants, traits e coverage. |
| **[Frontend Patterns](./frontend-test-patterns.md)** | Padrões para testes Vitest e Vue Test Utils, incluindo mocks (MSW), testes de componentes e stores. |
| **[Playwright E2E](./playwright.md)** | Guia completo de testes End-to-End com Playwright, Page Objects e Helpers. |
| **[Exemplos Playwright](./playwright-examples.md)** | Receitas e casos de uso comuns para testes E2E. |
| **[Seletores Playwright](./playwright-selectors.md)** | Catálogo de seletores estáveis (`data-cy`) para automação. |
| **[Plano de Cobertura](./services-coverage-plan.md)** | Estratégia e metas de cobertura de testes para módulos críticos. |

## 🧪 Estratégia de Testes

### 1. Backend (PHPUnit)
- **Feature Tests (`tests/Feature`)**: Foco principal. Testam endpoints API completos, simulando requisições HTTP reais, autenticação e banco de dados.
- **Unit Tests (`tests/Unit`)**: Testam lógica de negócio isolada em Services e Helpers complexos.

### 2. Frontend (Vitest)
- **Component Tests**: Validam renderização e interação de componentes Vue isolados.
- **Store/Logic Tests**: Validam lógica de estado (Pinia) e composables complexos.
- **Mocking**: Uso extensivo de MSW para simular respostas de API sem depender do backend.

### 3. E2E (Playwright)
- **Critical Paths**: Testam fluxos críticos do usuário final (Login, Agendamento, Pagamento).
- **Cross-Browser**: Garantem funcionamento em diferentes navegadores.

## ✅ Checklist de Qualidade

1.  **Caminho Feliz**: O fluxo principal funciona como esperado?
2.  **Autorização**: Usuário A não pode acessar dados do Usuário B (Multi-tenancy).
3.  **Validação**: O sistema rejeita dados inválidos e retorna erros apropriados (422).
4.  **Edge Cases**: Comportamento com listas vazias, valores nulos ou limites.
5.  **Performance**: Queries N+1 e tempos de resposta aceitáveis.
