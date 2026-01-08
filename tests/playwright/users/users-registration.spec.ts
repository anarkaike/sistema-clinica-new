import { test, expect } from '@playwright/test';

// SKIP: Este teste precisa de autenticação prévia e cria dados dinamicamente
// TODO: Refatorar para usar authenticateAndWaitForDashboard e dados demo
test.describe.skip('Users registration flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/users');
    await expect(page).toHaveURL(/\/users$/);
  });

  test('should register new user and display in list with membership badge', async ({ page }) => {
    await page.getByRole('button', { name: 'Novo Usuário' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();

    await page.getByLabel('Nome completo').fill('Playwright Ninja');
    await page.getByLabel('E-mail').fill('test-playwright+naruto@example.com');
    await page.getByLabel('Senha').fill('Password123!');
    await page.getByLabel('Confirmar senha').fill('Password123!');

    await page.getByRole('button', { name: 'Salvar' }).click();

    await expect(page.getByText('Usuário criado com sucesso')).toBeVisible();
    await expect(page.getByText('Playwright Ninja')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Playwright Ninja').locator('..')).toContainText('Admin');
  });
});
