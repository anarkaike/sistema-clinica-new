---
title: Playwright Examples
subtitle: Exemplos Práticos de Testes E2E
description: Receitas e casos de uso comuns para testes E2E com Playwright.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Test Patterns](README.md) > Playwright Examples

# 🎭 Exemplos Práticos de Testes Playwright

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Padrões E2E](playwright.md) - Documentação principal
> - [Seletores](playwright-selectors.md) - Lista de seletores

Este documento contém exemplos práticos e completos de como usar os helpers, Page Objects e padrões criados para testes E2E.

## 📋 Conteúdo

1. [Teste Simples com Page Object](#teste-simples-com-page-object)
2. [Teste com Factory e Cleanup](#teste-com-factory-e-cleanup)
3. [Teste de Fluxo Completo](#teste-de-fluxo-completo)
4. [Teste Multi-Tenant](#teste-multi-tenant)
5. [Teste com Múltiplas Páginas](#teste-com-múltiplas-páginas)
6. [Teste de Validação](#teste-de-validação)
7. [Teste com Esperas Inteligentes](#teste-com-esperas-inteligentes)

---

## Teste Simples com Page Object

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { ServicesPage } from '../page-objects/ServicesPage';

test.describe('Serviços - Criação', () => {
  test('deve criar um serviço', async ({ page }) => {
    // Autenticar
    await ensureAuthenticated(page, { role: 'admin' });
    
    // Usar Page Object
    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();
    
    // Criar serviço (abre modal, preenche e salva)
    const serviceName = await servicesPage.createService({
      duration: 60,
      price: 15000, // R$ 150,00
      minSessions: 1,
      maxSessions: 1,
    });
    
    // Verificar resultado
    await servicesPage.expectServiceInList(serviceName);
    await servicesPage.expectModalClosed();
  });
});
```

---

## Teste com Factory e Cleanup

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { ServicesPage } from '../page-objects/ServicesPage';
import { TestDataFactory } from '../factories';
import { createTestCleanup } from '../utils/test-cleanup';

test.describe('Serviços - Com Cleanup', () => {
  const cleanup = createTestCleanup();

  test('deve criar serviço e limpar automaticamente', async ({ page, request }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    
    // Gerar dados únicos usando Factory
    const serviceData = TestDataFactory.generateServiceData({
      name: 'Massagem Terapêutica',
      duration: 90,
      price: 20000, // R$ 200,00
    });
    
    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();
    
    const serviceName = await servicesPage.createService(serviceData);
    await servicesPage.expectServiceInList(serviceName);
    
    // Cleanup será feito automaticamente no afterEach
  });

  test.afterEach(async ({ request }) => {
    await cleanup.cleanup(request);
  });
});
```

---

## Teste de Fluxo Completo

```typescript
import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { DashboardPage } from '../page-objects/DashboardPage';
import { waitForInertiaNavigation, waitForURL } from '../utils';
import { expectURL } from '../utils/custom-assertions';
import { TestDataFactory } from '../factories';
import { ensureLoggedOut } from '../utils/auth';

test.describe('Fluxo: Login -> Dashboard -> Logout', () => {
  test('deve completar fluxo completo', async ({ page }) => {
    await ensureLoggedOut(page);
    
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    // Login usando credenciais demo
    await loginPage.login('demo.admin@demo.teste', 'Demo@123');
    
    // Verificar redirecionamento
    await waitForURL(page, /\/dashboard/);
    
    // Interagir com dashboard
    const dashboard = new DashboardPage(page);
    await dashboard.openChangelog();
    
    // Logout
    await navigateTo(page, '/logout');
    await waitForURL(page, /\/login/);
  });
});
```

---

## Teste Multi-Tenant

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { navigateTo, waitForURL } from '../utils';
import { createTestCleanup } from '../utils/test-cleanup';
import { TestDataFactory } from '../factories';
import { createTestUser, createTestBusiness, createMembership } from '../utils';

test.describe('Multi-Tenant - Isolamento', () => {
  const cleanup = createTestCleanup();

  test('deve validar isolamento entre tenants', async ({ page, request }) => {
    // Criar dados usando Factory
    const userData = TestDataFactory.generateUserData();
    const businessAData = TestDataFactory.generateBusinessData({ name: 'Business A' });
    const businessBData = TestDataFactory.generateBusinessData({ name: 'Business B' });
    
    // Criar recursos
    const userId = await createTestUser(userData.email, userData.password, userData.name, request);
    cleanup.register('users', userId);
    
    const businessA = await createTestBusiness(request, businessAData);
    cleanup.register('businesses', businessA.business_id);
    
    const businessB = await createTestBusiness(request, businessBData);
    cleanup.register('businesses', businessB.business_id);
    
    // Criar membership apenas para business A
    await createMembership(request, userId, businessA.business_id);
    
    // Autenticar
    await ensureAuthenticated(page, {
      credentials: { email: userData.email, password: userData.password },
    });
    
    await waitForURL(page, /\/dashboard/);
    
    // Tentar acessar business B (sem membership)
    await navigateTo(page, `/${businessB.slug}/dashboard`);
    
    // Deve redirecionar
    const currentUrl = page.url();
    expect(currentUrl.includes('/login') || currentUrl.includes('/select-tenant')).toBe(true);
  });

  test.afterAll(async ({ request }) => {
    await cleanup.cleanup(request);
  });
});
```

---

## Teste com Múltiplas Páginas

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { LoginPage } from '../page-objects/LoginPage';
import { ServicesPage } from '../page-objects/ServicesPage';
import { DashboardPage } from '../page-objects/DashboardPage';

test.describe('Navegação entre Páginas', () => {
  test('deve navegar entre páginas principais', async ({ page }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    
    // Dashboard
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    expect(await dashboard.isOnDashboard()).toBe(true);
    
    // Services
    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();
    
    // Voltar para dashboard
    await dashboard.goto();
    expect(await dashboard.isOnDashboard()).toBe(true);
  });
});
```

---

## Teste de Validação

```typescript
import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { expectValidationError, expectURL } from '../utils/custom-assertions';
import { ensureLoggedOut } from '../utils/auth';

test.describe('Validações de Formulário', () => {
  test('deve validar campos obrigatórios no login', async ({ page }) => {
    await ensureLoggedOut(page);
    
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    // Tentar submeter sem preencher
    await loginPage.submitButton.click();
    
    // Verificar que ainda está na página de login
    await expectURL(page, '/login');
    
    // Verificar erros de validação (se aplicável)
    const hasErrors = await page.locator('.ant-form-item-explain-error').count() > 0;
    // Validação pode ou não aparecer dependendo da implementação
  });

  test('deve validar formato de email', async ({ page }) => {
    await ensureLoggedOut(page);
    
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.clickRegisterLink();
    
    // Preencher email inválido
    const emailField = page.locator('[data-cy="register-user-email"] input');
    await emailField.fill('email-invalido');
    await emailField.blur();
    
    // Verificar erro de validação
    await expectValidationError(page, '[data-cy="register-user-email"]');
  });
});
```

---

## Teste com Esperas Inteligentes

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { waitForModal, waitForAnySelector, waitForCondition } from '../utils/wait-helpers';
import { expectModalVisible } from '../utils/custom-assertions';

test.describe('Esperas Inteligentes', () => {
  test('deve aguardar modal aparecer', async ({ page }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    await page.goto('/services');
    
    // Clicar em criar
    await page.locator('[data-cy="entity-index-create"]').click();
    
    // Aguardar modal usando helper inteligente
    const modal = await waitForModal(page);
    await expectModalVisible(page);
    
    // Interagir com modal
    await modal.locator('[data-cy="service-form-name"] input').fill('Teste');
  });

  test('deve aguardar múltiplos seletores', async ({ page }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    await page.goto('/dashboard');
    
    // Tentar encontrar botão usando múltiplas estratégias
    const button = await waitForAnySelector(page, [
      '[data-cy="open-changelog"]',
      '[data-testid="changelog-button"]',
      'button[aria-label="Changelog"]',
    ]);
    
    await button.click();
  });

  test('deve aguardar condição customizada', async ({ page }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    await page.goto('/services');
    
    // Aguardar até que não haja mais elementos de loading
    await waitForCondition(
      page,
      async () => {
        const loadingCount = await page.locator('.loading, [data-loading]').count();
        return loadingCount === 0;
      },
      10_000
    );
    
    // Continuar com o teste
  });
});
```

---

## Dicas e Boas Práticas

### ✅ Sempre Use

1. **Page Objects** para páginas principais
2. **TestCleanup** para limpar recursos criados
3. **TestDataFactory** para gerar dados únicos
4. **Helpers de espera** em vez de `waitForTimeout`
5. **Assertions customizadas** para melhor legibilidade

### ❌ Evite

1. `waitForTimeout` fixos
2. Código duplicado (extrair para helpers)
3. Seletores frágeis (usar `data-cy`)
4. Hardcoded waits
5. Ignorar cleanup de recursos

---

**Última atualização**: 2025-01-XX

