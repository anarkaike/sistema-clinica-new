# 🧪 Cypress E2E Testing

> Arquitetura robusta, escalável e performática para testes E2E.

## 📁 Estrutura

```
cypress/
├── e2e/                    # Testes E2E organizados por feature
│   ├── auth/               # Testes de autenticação
│   │   ├── login.cy.ts
│   │   └── session.cy.ts
│   └── dashboard/          # Testes do dashboard
│       └── dashboard.cy.ts
├── fixtures/               # Dados de teste
│   └── users.json
├── support/                # Suporte e utilitários
│   ├── commands.ts         # Comandos customizados
│   ├── e2e.ts              # Setup global E2E
│   ├── component.ts        # Setup para component testing
│   ├── types.ts            # Tipos TypeScript
│   ├── page-objects/       # Page Objects
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── DashboardPage.ts
│   │   └── index.ts
│   └── utils/              # Utilitários
│       ├── credentials.ts  # Credenciais demo
│       ├── helpers.ts      # Helpers gerais
│       ├── api.ts          # Utilitários de API
│       ├── wait.ts         # Utilitários de espera
│       └── index.ts
├── screenshots/            # Screenshots de falhas
├── videos/                 # Vídeos de execução
└── tsconfig.json           # Config TypeScript
```

## 🚀 Comandos

### Modos de Execução

| Modo | Comando | Descrição |
|------|---------|-----------|
| **Fast** | `npm run cy:fast` | Rápido, sem vídeo/screenshots, timeouts curtos |
| **Normal** | `npm run cy:run` | Balanceado, screenshots em falhas |
| **Verbose** | `npm run cy:verbose` | Lento, vídeo, DevTools, logs detalhados |
| **UI** | `npm run cy:open` | Interface gráfica do Cypress |

### Comandos Disponíveis

```bash
# Abrir Cypress UI
npm run cy:open

# Executar todos os testes (headless)
npm run cy:run

# Modo rápido (CI/desenvolvimento)
npm run cy:fast

# Modo verbose (debug)
npm run cy:verbose

# Executar spec específico
npm run cy:run -- --spec "cypress/e2e/auth/login.cy.ts"

# Executar com browser específico
npm run cy:run -- --browser chrome
```

## 🔐 Autenticação

### Login via UI
```typescript
// Login com role específica
cy.login('admin');
cy.login('receptionist');
cy.login('professional');
```

### Login via API (mais rápido)
```typescript
// Recomendado para testes que não testam o login
cy.loginApi('admin');
```

### Credenciais Demo

| Role | Email | Senha |
|------|-------|-------|
| admin | demo.admin@demo.teste | Demo@123 |
| admin-saas | demo.admin-saas@demo.teste | Demo@123 |
| receptionist | demo.receptionist@demo.teste | Demo@123 |
| professional | demo.professional@demo.teste | Demo@123 |
| financial | demo.financial@demo.teste | Demo@123 |
| patient | demo.patient@demo.teste | Demo@123 |

## 📄 Page Objects

### Uso Básico
```typescript
import { LoginPage, DashboardPage } from '../support/page-objects';

describe('Login Flow', () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  
  it('should login successfully', () => {
    loginPage.visit();
    loginPage.loginAsRole('admin');
    dashboardPage.assertOnDashboard();
  });
});
```

### Criando Novo Page Object
```typescript
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  protected readonly path = '/my-page';
  
  private readonly selectors = {
    myButton: '[data-cy="my-button"]',
  };
  
  clickMyButton(): void {
    cy.get(this.selectors.myButton).click();
  }
}
```

## 🛠️ Comandos Customizados

```typescript
// Seletores
cy.getByCy('login-button');        // [data-cy="login-button"]
cy.getByTestId('submit-form');     // [data-testid="submit-form"]

// Navegação
cy.navigateTo('/dashboard');
cy.waitForInertia();
cy.waitForPageLoad();

// Formulários
cy.fillForm({
  '[data-cy="email"]': 'test@test.com',
  '[data-cy="password"]': 'password123'
});

// API
cy.interceptApi('POST', '/api/login', 'loginRequest');
cy.apiRequest({ method: 'GET', url: '/api/users' });

// Sessões
cy.preserveSession('admin', () => cy.login('admin'));
cy.clearAllSessions();
```

## ⚙️ Configuração

### Variáveis de Ambiente

Crie `cypress.env.json` (não commitado):
```json
{
  "DEMO_PASSWORD": "Demo@123",
  "DEFAULT_ROLE": "admin",
  "TEST_MODE": "normal"
}
```

### Modos de Teste

| Variável | Valores | Descrição |
|----------|---------|-----------|
| `CYPRESS_TEST_MODE` | fast, normal, verbose | Modo de execução |
| `CYPRESS_BASE_URL` | URL | URL base da aplicação |
| `CYPRESS_CHROME_PROFILE_PATH` | Path | Reutilizar perfil Chrome |

### Reutilizar Sessão do Chrome

Para reutilizar a sessão do Chrome do desenvolvedor:

```bash
# Encontrar path do perfil Chrome
# macOS: ~/Library/Application Support/Google/Chrome/Default
# Linux: ~/.config/google-chrome/default
# Windows: %LOCALAPPDATA%\Google\Chrome\User Data\Default

export CYPRESS_CHROME_PROFILE_PATH="$HOME/Library/Application Support/Google/Chrome/Default"
npm run cy:open
```

## 🎯 Boas Práticas

1. **Use `data-cy` para seletores** - Mais estáveis que classes CSS
2. **Login via API** - Use `cy.loginApi()` quando não testar login
3. **Page Objects** - Encapsule interações de página
4. **Sessões cacheadas** - Reutilize sessões entre testes
5. **Modo fast para CI** - Economize tempo em pipelines
6. **Modo verbose para debug** - Vídeos e logs detalhados

## 🐛 Troubleshooting

### Testes lentos
- Use `cy:fast` para desenvolvimento
- Use `cy.loginApi()` ao invés de `cy.login()`
- Reduza `cy.wait()` desnecessários

### Sessão não persiste
- Verifique `PRESERVE_SESSION` em `cypress.env.json`
- Limpe sessões com `cy.clearAllSessions()`

### Elementos não encontrados
- Adicione `data-cy` aos elementos
- Use `cy.waitForPageLoad()` após navegação
- Aumente timeouts no modo verbose
