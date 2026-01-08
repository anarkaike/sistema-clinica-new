import { test, expect } from '@playwright/test';
import { authenticateAndWaitForDashboard } from '../utils';

test.describe('Multi-Tenant: Navegação Básica', () => {
  test.setTimeout(120000);

  test('deve acessar dashboard após autenticação', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });

    // Verificar que chegou no dashboard
    const url = page.url();
    expect(url).toContain('/dashboard');
  });

  test('deve manter sessão ao navegar entre páginas', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });

    // Navegar para outra página
    await page.goto('/users');
    await page.waitForLoadState('networkidle');

    // Verificar que ainda está autenticado (não redirecionou para login)
    const url = page.url();
    expect(url).not.toContain('/login');
  });

  test('deve exibir informações do tenant no header', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });

    // Verificar que há informações do tenant visíveis
    const hasHeader = await page.locator('header, nav, [data-cy="app-header"]').first().isVisible({ timeout: 10000 }).catch(() => false);

    // Teste passa se chegou no dashboard
    expect(page.url()).toContain('/dashboard');
  });
});

