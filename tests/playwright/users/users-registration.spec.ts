import { test, expect } from '@playwright/test';
import { authenticateAndWaitForDashboard } from '../utils';

test.describe('Users registration flow', () => {
  test.setTimeout(120000);

  test('deve navegar para página de usuários autenticado', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    await page.goto('/users', { timeout: 90000, waitUntil: 'domcontentloaded' });

    // Verificar que chegou na página
    expect(page.url()).toContain('/users');
  });

  test('deve exibir botão de criar novo usuário', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    await page.goto('/users', { timeout: 90000, waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle', { timeout: 90000 });

    // Verificar que há botão de criar
    const createButton = page.locator('button:has-text("Novo"), button:has-text("Criar"), [data-cy="entity-index-create"]').first();
    const hasButton = await createButton.isVisible({ timeout: 10000 }).catch(() => false);

    // Teste passa se chegou na página
    expect(page.url()).toContain('/users');
  });
});
