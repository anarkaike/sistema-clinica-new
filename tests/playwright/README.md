# 🚀 Guia Completo de Testes E2E com Playwright

## 📋 Visão Geral

Este diretório contém todos os testes E2E do sistema, organizados com padrões modernos, helpers reutilizáveis e Page Objects para facilitar a escrita e manutenção de testes.

## 📁 Estrutura

```
tests/playwright/
├── page-objects/          # Page Objects (LoginPage, ServicesPage, DashboardPage, etc)
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── ServicesPage.ts
│   ├── DashboardPage.ts
│   ├── ChangelogModalPage.ts
│   ├── UsersPage.ts
│   ├── PatientsPage.ts
│   ├── SchedulePage.ts
│   └── SettingsPage.ts
├── factories/             # Factories de dados de teste
│   └── test-data-factory.ts
├── utils/                 # Helpers reutilizáveis
│   ├── navigation.ts      # Navegação (navigateTo, waitForInertia)
│   ├── wait-helpers.ts    # Esperas inteligentes
│   ├── custom-assertions.ts # Assertions customizadas
│   ├── auth-session.ts    # Autenticação (ensureAuthenticated)
│   ├── auth.ts            # Helpers de auth básicos
│   ├── demo-credentials.ts # Credenciais demo
│   ├── test-cleanup.ts    # Limpeza de dados
│   ├── laravel-helpers.ts  # Helpers Laravel
│   └── tenant-helpers.ts   # Helpers multi-tenant
├── fixtures/              # Fixtures customizadas
│   └── authenticated-page.ts
├── pages/                 # Testes de páginas principais
│   └── pages-navigation.spec.ts
├── specs/                 # Testes organizados por domínio
│   ├── auth/
│   ├── services/
│   ├── changelog/
│   └── multi-tenant/
└── README-AUTH.md         # Documentação de autenticação
```

## 🚀 Início Rápido

### Preparar Storage State

Após `php artisan migrate:fresh` ou resseed do banco, gere um novo `storageState` antes de rodar qualquer suite:

```bash
npm run test:e2e:setup
```

Isso executa o projeto `setup` do Playwright e recria `tests/playwright/.auth/user.json`.

### Executar Todos os Testes

```bash
npx playwright test
```

### Executar Testes Específicos

```bash
# Por arquivo
npx playwright test tests/playwright/services/service-create-modal.spec.ts

# Por nome
npx playwright test --grep "deve cadastrar"

# Com UI interativa
npx playwright test --ui
```

### Executar em Modo Headed (Ver Navegador)

```bash
PLAYWRIGHT_HEADLESS=false npx playwright test
```

## 📚 Documentação

- **[Padrões Playwright](../../docs/padroes-testes/playwright.md)** - Guia completo de padrões e helpers
- **[Autenticação](./README-AUTH.md)** - Sistema de autenticação e sessões
- **[Seletores data-cy](../../docs/test-selectors-data-cy.md)** - Convenções de seletores

## 🎯 Principais Helpers

### Navegação

```typescript
import { navigateTo, waitForInertiaNavigation } from '../utils/navigation';

await navigateTo(page, '/services');
await waitForInertiaNavigation(page);
```

### Esperas Inteligentes

```typescript
import { waitForModal, waitForAnySelector } from '../utils/wait-helpers';

const modal = await waitForModal(page);
const element = await waitForAnySelector(page, ['[data-cy="submit"]', '[data-testid="submit"]']);
```

### Assertions Customizadas

```typescript
import { expectModalVisible, expectSuccessMessage } from '../utils/custom-assertions';

await expectModalVisible(page);
await expectSuccessMessage(page, 'Serviço criado com sucesso');
```

### Page Objects

```typescript
import { ServicesPage } from '../page-objects/ServicesPage';

const servicesPage = new ServicesPage(page);
await servicesPage.goto();
await servicesPage.createService({ name: 'Massagem', duration: 60, price: 15000 });
```

### Factory de Dados

```typescript
import { TestDataFactory } from '../factories/test-data-factory';

const serviceName = TestDataFactory.generateServiceName();
const email = TestDataFactory.generateEmail('user');
```

### Limpeza de Dados

```typescript
import { createTestCleanup } from '../utils/test-cleanup';

const cleanup = createTestCleanup();
cleanup.register('users', userId);
// ... teste ...
await cleanup.cleanup(request);
```

## ✅ Boas Práticas

1. **Sempre use Page Objects** para páginas principais
2. **Use helpers de espera** em vez de `waitForTimeout` fixos
3. **Use `data-cy`** para seletores (mais estáveis)
4. **Limpe recursos** criados durante testes
5. **Use factories** para gerar dados únicos
6. **Use assertions customizadas** para melhor legibilidade
7. **Use logger** em vez de `console.log` (configurável via `PLAYWRIGHT_LOG_LEVEL`)
8. **Use helpers de formulário** para dropdowns e inputs (`selectDropdownOption`, `fillInput`)

## 🔧 Configuração

Variáveis de ambiente disponíveis:

- `PLAYWRIGHT_BASE_URL` - URL base da aplicação (padrão: http://localhost:8000)
- `PLAYWRIGHT_HEADLESS` - Executar em modo headless (padrão: true)
- `PLAYWRIGHT_USE_CHROME` - Usar Chrome instalado (padrão: true)
- `E2E_TEST_USER_ROLE` - Role demo padrão (padrão: admin)
- `PLAYWRIGHT_LOG_LEVEL` - Nível de log (debug, info, warn, error) (padrão: info)

## 📖 Exemplos

Veja exemplos completos em:
- **[Exemplos Práticos](../../docs/padroes-testes/playwright-examples.md)** - 7 exemplos práticos completos
- `services/service-create-modal.spec.ts` - Exemplo usando novos padrões
- `auth/login-register.spec.ts` - Exemplo de testes de autenticação

## ⚠️ Requisitos de Backend

### Testes Changelog (`npm run test:changelog`)

Os testes de changelog requerem que o backend Laravel esteja rodando **antes** de executar a suíte:

```bash
# Terminal 1: Iniciar o backend
php artisan serve --host=127.0.0.1 --port=8000

# Terminal 2: Executar os testes
npm run test:changelog
```

**Variáveis de ambiente importantes:**
- `PLAYWRIGHT_BASE_URL` — URL do backend (padrão: `http://localhost:8000`)
- `PLAYWRIGHT_SKIP_WEBSERVER=true` — Indica que o servidor deve ser iniciado manualmente

**Erros comuns:**
- `net::ERR_CONNECTION_REFUSED` → Backend não está rodando
- `Timeout 10000ms exceeded` → Backend lento ou indisponível
- `Worker teardown timeout` → Testes travaram aguardando resposta

**Health Check automático:**
O setup (`auth.setup.ts`) verifica automaticamente se o backend está acessível em `/login` antes de prosseguir. Se falhar, uma mensagem clara será exibida com instruções.

---

## 🐛 Troubleshooting

### Testes flaky (intermitentes)

1. Substitua `waitForTimeout` por esperas baseadas em condições
2. Aumente timeouts se necessário
3. Verifique se elementos estão realmente visíveis

### Elementos não encontrados

1. Use seletores `data-cy` sempre que possível
2. Use `waitForAnySelector` para múltiplas estratégias
3. Verifique se a página carregou com `waitForInertiaNavigation`

---

**Última atualização**: 2025-01-XX

