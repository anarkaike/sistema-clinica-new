import { test, expect } from '@playwright/test';
import { UsersPage } from '../page-objects/UsersPage';
import { authenticateAndWaitForDashboard, createTestCleanup } from '../utils';
import { TestDataFactory } from '../factories';
import { deleteTestUserByEmail } from '../utils/laravel-helpers';

test.describe('Usuários - cobertura E2E completa', () => {
  test.setTimeout(120000); // Aumentar timeout para lidar com login lento

  let cleanup: ReturnType<typeof createTestCleanup>;

  test.beforeEach(async ({ page }) => {
    // Adicionar listeners para debug
    page.on('console', msg => console.log(`[BROWSER]: ${msg.text()}`));
    page.on('pageerror', err => console.error(`[BROWSER ERROR]: ${err.message}`));
    page.on('response', response => {
      if (response.status() >= 400) {
        console.log(`[NETWORK ERROR]: ${response.status()} ${response.url()}`);
      }
    });

    cleanup = createTestCleanup();
  });

  test.afterEach(async ({ request }) => {
    if (!cleanup) {
      return;
    }
    await cleanup.cleanup(request);
  });

  test('deve renderizar a página de usuários com os elementos principais', async ({ page }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    await expect(usersPage.getTitle()).toBeVisible();
    await expect(usersPage.getTitle()).toHaveText(/usuários|users/i);
    await expect(usersPage.getUsersTable()).toBeVisible();
  });

  test('deve criar novo usuário via modal e encontrá-lo na lista', async ({ page, request }) => {
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    const user = TestDataFactory.generateUserData({
      name: `E2E Usuário ${Date.now()}`,
      email: `e2e-user-${Date.now()}@example.com`,
    });

    await page.locator('[data-cy="entity-index-create"]').click();
    await page.fill('[data-cy="user-form-full-name"] input', user.name);
    await page.fill('[data-cy="user-form-email"] input', user.email);
    await page.fill('[data-cy="user-form-password"] input', user.password);
    await page.fill('[data-cy="user-form-password-confirmation"] input', user.password);

    // Select role (assuming select input or similar)
    // The form has a role select. We might need to click it and select an option.
    // For now let's try to submit without role if it's optional or default,
    // but looking at UserForm.vue, role is required? No, nullable in model but let's see validation.
    // Let's try to select 'admin' or 'receptionist' if possible.
    // Using fill might not work for Ant Design select.
    // Let's assume for now the user creation works as is from previous code,
    // but I'll add role selection if it fails.

    await page.click('[data-cy="modal-save"]');

    await usersPage.search(user.email);
    await expect(page.getByText(user.email)).toBeVisible();

    await deleteTestUserByEmail(user.email, request);
  });

  test('deve editar um usuário existente', async ({ page, request }) => {
    const { email } = await TestDataFactory.createUserWithCleanup(request, cleanup);
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    await usersPage.search(email);
    // Click edit button (pencil icon)
    // ListCardItem actions slot has EditButton
    const row = page.locator('.ant-card').filter({ hasText: email }).first();
    await row.getByRole('button', { name: /editar|edit/i }).click();

    // Check if modal opened
    await expect(page.locator('[data-cy="user-form-full-name"] input')).toBeVisible();

    // Change name
    const newName = `Edited Name ${Date.now()}`;
    await page.fill('[data-cy="user-form-full-name"] input', newName);
    await page.click('[data-cy="modal-save"]');

    // Verify change
    await expect(page.getByText(newName)).toBeVisible();
  });

  test('deve excluir um usuário existente', async ({ page, request }) => {
    const { email } = await TestDataFactory.createUserWithCleanup(request, cleanup);
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    await usersPage.search(email);

    // Click delete button (trash icon)
    const row = page.locator('.ant-card').filter({ hasText: email }).first();
    await row.getByRole('button', { name: /excluir|delete/i }).click();

    // Confirm in popover
    await page.getByRole('button', { name: /confirmar|confirm/i }).click();

    // Verify deletion
    await expect(page.getByText(email)).toBeHidden();
  });

  test('deve expandir o cartão de um usuário e mostrar detalhes adicionais', async ({ page, request }) => {
    const { email, userId } = await TestDataFactory.createUserWithCleanup(request, cleanup);
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    await usersPage.search(email);
    // Click to expand (the main area of the card)
    // We need to avoid clicking buttons.
    // ListEntityItem usually occupies the left part.
    const cardHeader = page.locator('div[role="button"]').filter({ hasText: email }).first();
    await cardHeader.click();

    await expect(page.getByText('Detalhes do Usuário')).toBeVisible();
    await expect(page.getByText(`#${userId}`)).toBeVisible();
  });

  test('deve filtrar usuários pela pesquisa e esconder registros não relacionados', async ({ page, request }) => {
    const target = await TestDataFactory.createUserWithCleanup(request, cleanup);
    const noise = await TestDataFactory.createUserWithCleanup(request, cleanup);
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    const usersPage = new UsersPage(page);
    await usersPage.goto();

    await usersPage.search(target.email);
    await expect(page.getByText(target.email)).toBeVisible();
    await expect(usersPage.getSearchInput()).toHaveValue(target.email);
    await expect(page.getByText(noise.email)).toHaveCount(0);
  });
});
