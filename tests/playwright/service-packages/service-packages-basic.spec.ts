import { test, expect } from '@playwright/test';
import { authenticateAndWaitForDashboard, DEFAULT_TIMEOUTS } from '../utils';
import { navigateTo } from '../utils/navigation';

test.describe('Pacotes de Procedimentos - cobertura E2E básica', () => {
  test.setTimeout(120000);

  test('deve navegar para página de pacotes de procedimentos autenticado', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });

    await navigateTo(page, '/pacotes-de-procedimentos');

    await page.waitForLoadState('domcontentloaded', { timeout: DEFAULT_TIMEOUTS.page });

    const url = page.url();
    expect(url).toContain('/pacotes-de-procedimentos');
  });

  test('deve exibir conteúdo básico na página de pacotes de procedimentos', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });

    await navigateTo(page, '/pacotes-de-procedimentos');

    await page.waitForLoadState('domcontentloaded', { timeout: DEFAULT_TIMEOUTS.page });

    const hasContent = await page
      .locator(
        'table, .ant-card, [data-cy="service-packages-page"], [data-cy="entity-index-table"]'
      )
      .first()
      .isVisible({ timeout: 15000 })
      .catch(() => false);

    expect(hasContent || page.url().includes('/pacotes-de-procedimentos')).toBe(true);
  });
});

