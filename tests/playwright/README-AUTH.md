# 🚀 Abstração de Autenticação para Testes Playwright

## 📋 Visão Geral

Foi criada uma camada de abstração completa para gerenciamento de autenticação nos testes Playwright. Esta abstração garante que **todos os testes tenham uma sessão autenticada sempre disponível**, reutilizando sessões quando possível e fazendo reautenticação automática quando necessário.

**✨ NOVO:** Agora usa automaticamente as credenciais demo das seeders baseadas em **role**, facilitando o uso consistente em todos os testes.

## ✨ Principais Benefícios

1. **Sessão Sempre Viva**: A abstração verifica e mantém a sessão ativa automaticamente
2. **Reutilização de Sessão**: Reutiliza sessões válidas, evitando logins desnecessários
3. **Reautenticação Automática**: Faz login automaticamente quando a sessão expira
4. **Credenciais Demo por Role**: Usa automaticamente usuários demo das seeders baseados em role
5. **Chrome Normal**: Configurado para usar o Chrome instalado (não apenas a versão do Playwright)
6. **Perfil Persistente**: Suporte para usar perfil persistente do Chrome (opcional)

## 🔧 Como Usar

### Método 1: `ensureAuthenticated()` com Role (Recomendado) ⭐

Use esta função especificando a **role** do usuário demo:

```typescript
import { test, expect } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';

test('meu teste autenticado', async ({ page }) => {
  // Garantir autenticação usando role demo (admin por padrão)
  await ensureAuthenticated(page, {
    role: 'admin', // Usa demo.admin@demo.teste
  });
  
  // Seu teste aqui...
  await page.goto('/services');
});
```

### Método 2: Role Padrão (Mais Simples)

Se não especificar role, usa a role padrão (admin) ou a configurada em `E2E_TEST_USER_ROLE`:

```typescript
import { ensureAuthenticated } from '../utils/auth-session';

test('meu teste', async ({ page }) => {
  // Usa role padrão (admin ou E2E_TEST_USER_ROLE)
  await ensureAuthenticated(page);
  
  // Seu teste aqui...
});
```

### Método 3: Com Credenciais Customizadas

Para usar credenciais diferentes das demo (não recomendado para testes normais):

```typescript
await ensureAuthenticated(page, {
  credentials: {
    email: 'usuario@exemplo.com',
    password: 'senha123',
    slug: 'business-slug', // Opcional para multi-tenant
  },
});
```

### Método 4: Forçar Reautenticação

Para forçar novo login mesmo se já estiver autenticado:

```typescript
await ensureAuthenticated(page, {
  role: 'admin',
  forceReauth: true,
});
```

## 👥 Roles Disponíveis

As seguintes roles estão disponíveis (criadas por `UsersDemoSeeder`):

| Role | Email | Descrição |
|------|-------|-----------|
| `admin-saas` | `demo.admin-saas@demo.teste` | Administrador do SaaS (nível plataforma) |
| `admin` | `demo.admin@demo.teste` | Administrador da organização |
| `receptionist` | `demo.receptionist@demo.teste` | Atendimento e agendamentos |
| `marketing` | `demo.marketing@demo.teste` | Marketing - Controle de campanhas |
| `stock-control` | `demo.stock-control@demo.teste` | Almoxarifado - Controle de estoque |
| `purchase-control` | `demo.purchase-control@demo.teste` | Compras - Controle de compras |
| `professional` | `demo.professional@demo.teste` | Prestador de procedimentos |
| `financial` | `demo.financial@demo.teste` | Gestão financeira |
| `patient` | `demo.patient@demo.teste` | Paciente da clínica |
| `supplier` | `demo.supplier@demo.teste` | Fornecedor da clínica |

**Senha padrão para todos:** `Demo@123`

## 🔐 Helper de Credenciais Demo

Você também pode usar diretamente o helper de credenciais:

```typescript
import { getDemoCredentials, getDefaultDemoCredentials } from '../utils/demo-credentials';

// Obter credenciais de uma role específica
const adminCreds = getDemoCredentials('admin');
// { email: 'demo.admin@demo.teste', password: 'Demo@123', role: 'admin', roleName: 'Admin' }

// Obter credenciais padrão
const defaultCreds = getDefaultDemoCredentials();
```

## 🚫 Garantir Logout

Para testes que precisam começar sem autenticação:

```typescript
import { ensureLoggedOut } from '../utils/auth';

test('teste sem autenticação', async ({ page }) => {
  await ensureLoggedOut(page);
  // Seu teste aqui...
});
```

## 🌐 Usar Chrome Normal com Perfil Persistente

Para usar o Chrome normal (não a versão do Playwright) e reutilizar sessões entre execuções:

### Opção 1: Variável de Ambiente

```bash
export PLAYWRIGHT_USE_CHROME=true
export PLAYWRIGHT_USER_DATA_DIR="tests/playwright/.chrome-profile"
export PLAYWRIGHT_HEADLESS=false  # Para ver o navegador
npx playwright test
```

### Opção 2: Fixture de Contexto Persistente

```typescript
import { persistentContextFixture } from '../fixtures/authenticated-page';

const test = persistentContextFixture;

test('meu teste', async ({ persistentPage }) => {
  // persistentPage usa contexto persistente do Chrome
  await persistentPage.goto('/services');
});
```

## ⚙️ Configurações

### Variáveis de Ambiente Disponíveis

- `E2E_TEST_USER_ROLE` - Role demo padrão para testes (padrão: `admin`)
- `E2E_TEST_EMAIL` - Email customizado (sobrescreve credenciais demo)
- `E2E_TEST_PASSWORD` - Senha customizada (sobrescreve credenciais demo)
- `PLAYWRIGHT_USE_CHROME` - Usar Chrome instalado (padrão: `true`)
- `PLAYWRIGHT_USER_DATA_DIR` - Diretório do perfil persistente
- `PLAYWRIGHT_HEADLESS` - Executar em modo headless (padrão: `true`)
- `PLAYWRIGHT_BASE_URL` - URL base da aplicação

### Exemplo de Configuração Completa

```bash
# .env ou export antes de executar
export E2E_TEST_USER_ROLE=admin
export PLAYWRIGHT_USE_CHROME=true
export PLAYWRIGHT_USER_DATA_DIR="tests/playwright/.chrome-profile"
export PLAYWRIGHT_HEADLESS=false
export PLAYWRIGHT_BASE_URL="http://localhost:8000"
```

## 📁 Arquivos Criados/Modificados

### Novos Arquivos

- `tests/playwright/utils/demo-credentials.ts` - Helper centralizado para credenciais demo
- `tests/playwright/utils/auth-session.ts` - Camada de abstração principal
- `tests/playwright/fixtures/authenticated-page.ts` - Fixtures customizadas

### Arquivos Modificados

- `tests/playwright/utils/auth.ts` - Adicionada função `ensureLoggedOut`
- `tests/playwright/auth.setup.ts` - Atualizado para usar credenciais demo
- `playwright.config.ts` - Configurado para usar Chrome normal
- `.gitignore` - Adicionado diretório de perfil
- Testes refatorados para usar a nova abstração

## 🔄 Migração de Testes Existentes

### Antes:

```typescript
import { login } from '../utils/auth';

test('meu teste', async ({ page }) => {
  await login(page, 'test@example.com', 'password123');
  // ...
});
```

### Depois (Recomendado):

```typescript
import { ensureAuthenticated } from '../utils/auth-session';

test('meu teste', async ({ page }) => {
  await ensureAuthenticated(page, { role: 'admin' });
  // ...
});
```

### Depois (Mais Simples):

```typescript
import { ensureAuthenticated } from '../utils/auth-session';

test('meu teste', async ({ page }) => {
  await ensureAuthenticated(page); // Usa role padrão
  // ...
});
```

## 🐛 Troubleshooting

### Sessão não está sendo reutilizada

1. Verifique se `storageState` está configurado no `playwright.config.ts`
2. Verifique se o arquivo `tests/playwright/.auth/user.json` existe
3. Execute o setup de autenticação: `npx playwright test --project=setup`

### Usuário demo não existe

1. Execute as seeders: `php artisan db:seed`
2. Verifique se `UsersDemoSeeder` foi executado
3. Verifique se a role especificada existe

### Chrome normal não está sendo usado

1. Verifique se `PLAYWRIGHT_USE_CHROME` não está definido como `false`
2. Verifique se o Chrome está instalado no sistema
3. No macOS, o Playwright pode precisar de permissões adicionais

### Erro de autenticação

1. Verifique se as seeders foram executadas (`php artisan db:seed`)
2. Verifique se a role especificada existe
3. Verifique se a aplicação está rodando na URL configurada

## 📚 Referências

- [Documentação Playwright - Authentication](https://playwright.dev/docs/auth)
- [Documentação Playwright - Persistent Context](https://playwright.dev/docs/api/class-browser#browser-new-context)
- `database/seeders/UsersDemoSeeder.php` - Criação de usuários demo
- `database/seeders/InitialAccessSeeder.php` - Definição de roles
