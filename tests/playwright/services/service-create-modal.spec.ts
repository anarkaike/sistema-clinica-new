import { test, expect } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';

/**
 * E2E: Cadastro de serviço via modal em /services
 *
 * Premissas:
 * - Usuário autenticado via ensureAuthenticated usando role demo (admin por padrão)
 * - Existe business/membership válido no contexto do usuário demo
 * - Usuário demo já deve existir (criado por UsersDemoSeeder)
 */
test.describe('Serviços - cadastro via modal', () => {
  test('deve cadastrar um serviço pelo modal em /services', async ({ page }) => {
    // Garantir autenticação usando role demo (admin por padrão)
    await ensureAuthenticated(page, {
      role: 'admin', // Admin tem permissões para criar serviços
    });

    const timestamp = Date.now();
    const serviceName = `Serviço E2E ${timestamp}`;

    await page.goto('/services');
    await page.waitForLoadState('networkidle');

    // Abrir modal de criação
    const openCreate = page.locator('[data-cy="entity-index-create"]');
    await expect(openCreate).toBeVisible({ timeout: 15_000 });
    await openCreate.click();

    // Preencher formulário (aba principal)
    await expect(page.locator('[data-cy="service-form-name"] input')).toBeVisible({ timeout: 15_000 });
    await page.locator('[data-cy="service-form-name"] input').fill(serviceName);

    // Duração (input-number do Ant)
    await page.locator('[data-cy="service-form-duration"] input').fill('30');

    // Preço (campo monetário: digitos => últimos 2 são centavos)
    await page.locator('[data-cy="service-form-price"] input').fill('10000'); // R$ 100,00

    // Sessões mín/max (backend exige ambos)
    await page.locator('[data-cy="service-form-min-sessions"] input').fill('1');
    await page.locator('[data-cy="service-form-max-sessions"] input').fill('1');

    // Salvar
    const saveButton = page.locator('[data-cy="modal-save"]');
    await expect(saveButton).toBeVisible({ timeout: 10_000 });
    await saveButton.click();

    // Modal deve fechar e o serviço deve aparecer na lista (business novo tende a estar vazio)
    await expect(page.locator('.ant-modal')).toHaveCount(0, { timeout: 15_000 });
    await expect(page.getByText(serviceName).first()).toBeVisible({ timeout: 15_000 });
  });
});

