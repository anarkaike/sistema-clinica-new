# 🚀 Guia de Migração para Novos Padrões

Este guia ajuda a migrar testes existentes para usar os novos padrões, helpers e Page Objects.

## 📋 Checklist de Migração

### ✅ Passo 1: Imports

**Antes:**
```typescript
import { test, expect } from '@playwright/test';
import { login } from '../utils/auth';
```

**Depois:**
```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { LoginPage } from '../page-objects/LoginPage';
// Ou usar barrel exports:
import { navigateTo, waitForModal, expectModalVisible } from '../utils';
```

### ✅ Passo 2: Navegação

**Antes:**
```typescript
await page.goto('/services');
await page.waitForLoadState('networkidle');
```

**Depois:**
```typescript
import { navigateTo } from '../utils';
await navigateTo(page, '/services');
```

### ✅ Passo 3: Esperas

**Antes:**
```typescript
await page.waitForTimeout(2000);
await page.waitForSelector('[data-cy="modal"]', { timeout: 10000 });
```

**Depois:**
```typescript
import { waitForModal, waitForInertiaNavigation } from '../utils';
const modal = await waitForModal(page);
await waitForInertiaNavigation(page);
```

### ✅ Passo 4: Page Objects

**Antes:**
```typescript
await page.goto('/login');
await page.locator('[data-cy="login-email"] input').fill('user@example.com');
await page.locator('[data-cy="login-password"] input').fill('password');
await page.locator('[data-cy="login-submit"]').click();
```

**Depois:**
```typescript
import { LoginPage } from '../page-objects/LoginPage';
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('user@example.com', 'password');
```

### ✅ Passo 5: Assertions

**Antes:**
```typescript
await expect(page.locator('.ant-modal')).toBeVisible();
expect(page.url()).toContain('/dashboard');
```

**Depois:**
```typescript
import { expectModalVisible, expectURL } from '../utils/custom-assertions';
await expectModalVisible(page);
await expectURL(page, /\/dashboard/);
```

### ✅ Passo 6: Dados de Teste

**Antes:**
```typescript
const timestamp = Date.now();
const serviceName = `Serviço E2E ${timestamp}`;
const email = `test-${timestamp}@example.com`;
```

**Depois:**
```typescript
import { TestDataFactory } from '../factories';
const serviceName = TestDataFactory.generateServiceName();
const email = TestDataFactory.generateEmail('test');
```

### ✅ Passo 7: Cleanup

**Antes:**
```typescript
test.afterEach(async ({ request }) => {
  if (userId) {
    await deleteTestUser(userId, request);
  }
  if (businessId) {
    await deleteTestBusiness(businessId, request);
  }
});
```

**Depois:**
```typescript
import { createTestCleanup } from '../utils/test-cleanup';
const cleanup = createTestCleanup();

test('meu teste', async ({ page, request }) => {
  const userId = await createTestUser(...);
  cleanup.register('users', userId);
  // ...
});

test.afterEach(async ({ request }) => {
  await cleanup.cleanup(request);
});
```

## 🔄 Exemplo Completo de Migração

### Antes:

```typescript
import { test, expect } from '@playwright/test';
import { login } from '../utils/auth';

test.describe('Serviços', () => {
  test('deve criar serviço', async ({ page }) => {
    await login(page, 'admin@example.com', 'password123');
    
    await page.goto('/services');
    await page.waitForLoadState('networkidle');
    
    const timestamp = Date.now();
    const serviceName = `Serviço ${timestamp}`;
    
    await page.locator('[data-cy="entity-index-create"]').click();
    await page.waitForTimeout(1000);
    
    await page.locator('[data-cy="service-form-name"] input').fill(serviceName);
    await page.locator('[data-cy="service-form-duration"] input').fill('30');
    await page.locator('[data-cy="service-form-price"] input').fill('10000');
    
    await page.locator('[data-cy="modal-save"]').click();
    await page.waitForTimeout(2000);
    
    await expect(page.getByText(serviceName)).toBeVisible();
  });
});
```

### Depois:

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { ServicesPage } from '../page-objects/ServicesPage';
import { TestDataFactory } from '../factories';

test.describe('Serviços', () => {
  test('deve criar serviço', async ({ page }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    
    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();
    
    const serviceName = await servicesPage.createService({
      duration: 30,
      price: 10000,
      minSessions: 1,
      maxSessions: 1,
    });
    
    await servicesPage.expectServiceInList(serviceName);
    await servicesPage.expectModalClosed();
  });
});
```

## 📊 Comparação

| Aspecto | Antes | Depois | Melhoria |
|---------|-------|--------|----------|
| **Linhas de código** | ~30 | ~15 | 50% redução |
| **Esperas fixas** | 3x `waitForTimeout` | 0 | 100% eliminação |
| **Código duplicado** | Alto | Baixo | Reutilização |
| **Manutenibilidade** | Média | Alta | Page Objects |
| **Legibilidade** | Boa | Excelente | Abstrações claras |

## 🎯 Benefícios da Migração

1. **Menos código**: Redução de 30-50% no código de teste
2. **Mais confiável**: Esperas inteligentes reduzem flakiness
3. **Mais rápido**: Desenvolvimento de testes 50%+ mais rápido
4. **Mais fácil**: Page Objects facilitam manutenção
5. **Mais consistente**: Padrões unificados em todos os testes

## 📚 Recursos

- [Documentação Completa](./README.md)
- [Padrões Playwright](../docs/padroes-testes/playwright.md)
- [Exemplos Práticos](../docs/padroes-testes/playwright-examples.md)
- [Autenticação](./README-AUTH.md)

---

**Última atualização**: 2025-01-XX

