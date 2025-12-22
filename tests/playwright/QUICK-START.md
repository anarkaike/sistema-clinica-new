# 🚀 Quick Start - Testes Playwright

> Guia rápido para começar a escrever testes E2E

## 📦 Imports Essenciais

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils';
import { ServicesPage } from '../page-objects/ServicesPage';
import { TestDataFactory } from '../factories';
import { createTestCleanup } from '../utils/test-cleanup';
```

## 🎯 Template Básico

```typescript
import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils';
import { ServicesPage } from '../page-objects/ServicesPage';

test.describe('Meu Teste', () => {
  test('deve fazer algo', async ({ page }) => {
    // 1. Autenticar
    await ensureAuthenticated(page, { role: 'admin' });
    
    // 2. Usar Page Object
    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();
    
    // 3. Interagir
    await servicesPage.createService({ name: 'Teste', duration: 30 });
    
    // 4. Verificar
    await servicesPage.expectServiceInList('Teste');
  });
});
```

## 📚 Recursos Principais

### Autenticação
```typescript
await ensureAuthenticated(page, { role: 'admin' });
```

### Navegação
```typescript
import { navigateTo } from '../utils';
await navigateTo(page, '/services');
```

### Esperas
```typescript
import { waitForModal, waitForInertiaNavigation } from '../utils';
const modal = await waitForModal(page);
await waitForInertiaNavigation(page);
```

### Assertions
```typescript
import { expectModalVisible, expectSuccessMessage } from '../utils';
await expectModalVisible(page);
await expectSuccessMessage(page, 'Sucesso!');
```

### Factory
```typescript
import { TestDataFactory } from '../factories';
const email = TestDataFactory.generateEmail('user');
```

### Cleanup
```typescript
import { createTestCleanup } from '../utils/test-cleanup';
const cleanup = createTestCleanup();
cleanup.register('users', userId);
// ... teste ...
await cleanup.cleanup(request);
```

## 🎨 Page Objects Disponíveis

- `LoginPage` - Página de login
- `DashboardPage` - Dashboard
- `ServicesPage` - Página de serviços
- `ChangelogModalPage` - Modal de changelog

## 📖 Documentação Completa

- **[README.md](./README.md)** - Visão geral completa
- **[Padrões Playwright](../../docs/padroes-testes/playwright.md)** - Guia detalhado
- **[Exemplos Práticos](../../docs/padroes-testes/playwright-examples.md)** - 7 exemplos
- **[Guia de Migração](./MIGRATION-GUIDE.md)** - Migrar testes antigos

---

**Última atualização**: 2025-01-XX

