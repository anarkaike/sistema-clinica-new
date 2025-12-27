---
title: Playwright E2E
subtitle: Padrões de Testes End-to-End
description: Guia completo de testes End-to-End com Playwright, Page Objects e Helpers.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Test Patterns](README.md) > Playwright E2E

# 🎭 Padrões de Testes E2E com Playwright

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Exemplos Práticos](playwright-examples.md) - Receitas e casos de uso
> - [Seletores Data-CY](playwright-selectors.md) - Catálogo de seletores estáveis
> - [Autenticação em Testes](../../../../tests/playwright/README-AUTH.md) - Guia completo de autenticação
> - [Page Object Model](https://playwright.dev/docs/pom) - Conceito oficial

## Visão Geral

Este documento descreve os padrões, helpers e Page Objects criados para facilitar a escrita e manutenção de testes E2E com Playwright. O objetivo é **reduzir código duplicado**, **melhorar a legibilidade** e **aumentar a confiabilidade** dos testes.

## Estrutura de Diretórios

```
tests/playwright/
├── page-objects/          # Page Objects (LoginPage, ServicesPage, etc)
├── factories/             # Factories de dados de teste
├── utils/                 # Helpers reutilizáveis
│   ├── navigation.ts     # Helpers de navegação
│   ├── wait-helpers.ts   # Esperas inteligentes
│   ├── custom-assertions.ts # Assertions customizadas
│   ├── auth-session.ts   # Autenticação
│   └── test-cleanup.ts   # Limpeza de dados
├── fixtures/             # Fixtures customizadas
└── specs/                # Testes (arquivos .spec.ts)
```

## Helpers de Navegação

### `navigateTo()`

Navega para uma URL e aguarda carregamento completo, incluindo Inertia.js.

```typescript
import { navigateTo } from '../utils/navigation';

// Navegação simples
await navigateTo(page, '/services');

// Com opções customizadas
await navigateTo(page, '/dashboard', {
  waitFor: 'networkidle',
  timeout: 30_000,
  waitForInertia: true
});
```

### `waitForInertiaNavigation()`

Aguarda navegação SPA do Inertia.js completar.

```typescript
import { waitForInertiaNavigation } from '../utils/navigation';

await page.click('[data-cy="submit"]');
await waitForInertiaNavigation(page);
```

## Helpers de Espera Inteligente

### `waitForModal()`

Aguarda um modal aparecer.

```typescript
import { waitForModal } from '../utils/wait-helpers';

const modal = await waitForModal(page);
await modal.locator('[data-cy="save"]').click();
```

### `waitForAnySelector()`

Tenta múltiplos seletores até encontrar um visível.

```typescript
import { waitForAnySelector } from '../utils/wait-helpers';

const element = await waitForAnySelector(page, [
  '[data-cy="submit"]',
  '[data-testid="submit"]',
  'button:has-text("Salvar")'
]);
```

### `waitForCondition()`

Aguarda uma condição customizada ser verdadeira.

```typescript
import { waitForCondition } from '../utils/wait-helpers';

await waitForCondition(
  page,
  () => page.locator('.loading').count() === 0,
  10_000
);
```

## Assertions Customizadas

### `expectModalVisible()`

Verifica se um modal está visível.

```typescript
import { expectModalVisible } from '../utils/custom-assertions';

await expectModalVisible(page);
```

### `expectSuccessMessage()`

Verifica se uma mensagem de sucesso está visível.

```typescript
import { expectSuccessMessage } from '../utils/custom-assertions';

await expectSuccessMessage(page);
await expectSuccessMessage(page, 'Serviço criado com sucesso');
```

### `expectURL()`

Verifica se a URL atual corresponde a um padrão.

```typescript
import { expectURL } from '../utils/custom-assertions';

await expectURL(page, /\/dashboard/);
```

## Page Objects

### LoginPage

```typescript
import { LoginPage } from '../page-objects/LoginPage';

const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('user@example.com', 'password123');
```

### ServicesPage

```typescript
import { ServicesPage } from '../page-objects/ServicesPage';

const servicesPage = new ServicesPage(page);
await servicesPage.goto();
await servicesPage.createService({
  name: 'Massagem',
  duration: 60,
  price: 15000, // R$ 150,00 em centavos
  minSessions: 1,
  maxSessions: 1
});
```

### DashboardPage

```typescript
import { DashboardPage } from '../page-objects/DashboardPage';

const dashboard = new DashboardPage(page);
await dashboard.goto();
const modal = await dashboard.openChangelog();
```

## Factory de Dados

### `TestDataFactory`

Gera dados únicos para testes.

```typescript
import { TestDataFactory } from '../factories/test-data-factory';

const serviceName = TestDataFactory.generateServiceName();
const email = TestDataFactory.generateEmail('user');
const business = TestDataFactory.generateBusinessData();
```

## Limpeza de Dados

### `TestCleanup`

Gerencia limpeza automática de recursos.

```typescript
import { createTestCleanup } from '../utils/test-cleanup';

const cleanup = createTestCleanup();

test('meu teste', async ({ page, request }) => {
  const userId = await createTestUser(...);
  cleanup.register('users', userId);
  
  // ... teste ...
});

test.afterEach(async ({ request }) => {
  await cleanup.cleanup(request);
});
```

## Padrões de Teste

### Estrutura Básica

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { ServicesPage } from '../page-objects/ServicesPage';
import { createTestCleanup } from '../utils/test-cleanup';

test.describe('Serviços', () => {
  const cleanup = createTestCleanup();

  test('deve criar serviço', async ({ page, request }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    
    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();
    
    const serviceName = await servicesPage.createService();
    await servicesPage.expectServiceInList(serviceName);
  });

  test.afterEach(async ({ request }) => {
    await cleanup.cleanup(request);
  });
});
```

### Exemplo Completo: Teste de Login

```typescript
import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { expectURL } from '../utils/custom-assertions';
import { waitForInertiaNavigation } from '../utils';

test.describe('Login', () => {
  test('deve fazer login com credenciais válidas', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    await loginPage.login('user@example.com', 'password123');
    
    await expectURL(page, /\/dashboard/);
  });

  test('deve exibir erro com credenciais inválidas', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    await loginPage.fillForm('invalid@example.com', 'wrong');
    await loginPage.submit();
    
    const hasError = await loginPage.hasErrorMessage();
    expect(hasError).toBe(true);
  });
});
```

### Exemplo: Teste com Factory e Cleanup

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { ServicesPage } from '../page-objects/ServicesPage';
import { TestDataFactory } from '../factories';
import { createTestCleanup } from '../utils/test-cleanup';

test.describe('Serviços com Cleanup', () => {
  const cleanup = createTestCleanup();

  test('deve criar e limpar serviço', async ({ page, request }) => {
    await ensureAuthenticated(page, { role: 'admin' });
    
    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();
    
    // Usar Factory para gerar dados únicos
    const serviceData = TestDataFactory.generateServiceData({
      name: 'Massagem Relaxante',
      price: 15000, // R$ 150,00
    });
    
    const serviceName = await servicesPage.createService(serviceData);
    await servicesPage.expectServiceInList(serviceName);
    
    // Cleanup será feito automaticamente no afterEach
  });

  test.afterEach(async ({ request }) => {
    await cleanup.cleanup(request);
  });
});
```

### Exemplo: Teste Multi-Tenant

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { navigateTo, waitForURL } from '../utils';
import { expectURL } from '../utils/custom-assertions';
import { TestDataFactory } from '../factories';
import { createTestCleanup } from '../utils/test-cleanup';

test.describe('Multi-Tenant', () => {
  const cleanup = createTestCleanup();

  test('deve validar isolamento entre tenants', async ({ page, request }) => {
    // Criar dados usando Factory
    const userData = TestDataFactory.generateUserData();
    const businessData = TestDataFactory.generateBusinessData();
    
    // ... criar usuário e business ...
    cleanup.register('users', userId);
    cleanup.register('businesses', businessId);
    
    await ensureAuthenticated(page, {
      credentials: { email: userData.email, password: userData.password },
    });
    
    await waitForURL(page, /\/dashboard/);
    await navigateTo(page, `/${businessData.slug}/dashboard`);
    
    // ... validações ...
  });

  test.afterAll(async ({ request }) => {
    await cleanup.cleanup(request);
  });
});
```

## Boas Práticas

### ✅ Fazer

- Usar Page Objects para páginas principais
- Usar helpers de espera inteligente em vez de `waitForTimeout`
- Usar `TestCleanup` para limpar recursos criados
- Usar `TestDataFactory` para gerar dados únicos
- Usar assertions customizadas para melhor legibilidade

### ❌ Evitar

- `waitForTimeout` fixos (usar esperas baseadas em condições)
- Código duplicado (extrair para helpers ou Page Objects)
- Seletores frágeis (usar `data-cy` sempre que possível)
- Hardcoded waits (usar timeouts configuráveis)

## Troubleshooting

### Testes flaky (intermitentes)

1. Substituir `waitForTimeout` por esperas baseadas em condições
2. Aumentar timeouts se necessário
3. Verificar se elementos estão realmente visíveis antes de interagir

### Elementos não encontrados

1. Verificar se está usando seletores `data-cy`
2. Usar `waitForAnySelector` para múltiplas estratégias
3. Verificar se a página carregou completamente com `waitForInertiaNavigation`

## Referências

- [Documentação Playwright](https://playwright.dev)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)

---

**Última atualização**: 2025-01-XX

