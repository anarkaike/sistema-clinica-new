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

## 🚀 Início Rápido (Novo!)

A partir de agora, basta executar:

```bash
npm run test:changelog
```

O Playwright irá **automaticamente**:
1. ✅ Iniciar o backend Laravel (`php artisan serve`)
2. ✅ Iniciar o Vite dev server (`npm run dev`)
3. ✅ Executar seeders se necessário
4. ✅ Rodar os testes com 1 worker (evita sobrecarga)

### Modo Manual (opcional)

Se preferir controlar os servidores manualmente:

```bash
# Terminal 1: Backend
php artisan serve --host=127.0.0.1 --port=8000

# Terminal 2: Vite
npm run dev

# Terminal 3: Testes (pula auto-start)
PLAYWRIGHT_SKIP_WEBSERVER=true npm run test:changelog
```

## ⚙️ Configurações Otimizadas

| Configuração | Local | CI |
| :--- | :---: | :---: |
| Workers | 1 | 2 |
| Timeout | 60s | 90s |
| Paralelo | Não | Sim |
| Retry | 0 | 2 |

**Variáveis de ambiente:**
- `PLAYWRIGHT_WORKERS` — Número de workers (padrão: 1 local, 2 CI)
- `PLAYWRIGHT_SKIP_WEBSERVER=true` — Não auto-iniciar servidores
- `PLAYWRIGHT_RUN_SEEDS=false` — Não executar seeders automaticamente
- `PLAYWRIGHT_SKIP_VITE=true` — Não verificar Vite (usar build de produção)

## ⚠️ Troubleshooting

### Erros comuns e soluções

| Erro | Causa | Solução |
| :--- | :--- | :--- |
| `net::ERR_CONNECTION_REFUSED` | Backend não rodando | Aguarde auto-start ou inicie manualmente |
| `Selector timeout` | Frontend não hidratou | Verifique se Vite está rodando |
| `Worker teardown timeout` | Servidor sobrecarregado | Use `--workers=1` |
| `Seeders failed` | Banco não migrado | Execute `php artisan migrate` |

### Health Check automático

O `global-setup.ts` verifica automaticamente:
- Backend Laravel disponível em `/login`
- Vite dev server disponível em `:5173`
- Executa seeders se necessário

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

