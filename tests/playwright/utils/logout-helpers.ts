import { Page } from '@playwright/test';
import { navigateTo, waitForInertiaNavigation } from './navigation';
import { expectURL } from './custom-assertions';
import { waitForURL } from './wait-helpers';

/**
 * Helpers para logout
 * 
 * Centraliza a lógica de logout, suportando diferentes
 * formas de logout (menu do usuário, sidebar, rota direta).
 */

/**
 * Realiza logout através do menu do usuário
 * 
 * Tenta usar o menu do usuário primeiro, com fallback
 * para rota direta se o menu não estiver disponível.
 * 
 * @param page - Página do Playwright
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await logoutViaUserMenu(page);
 * await expectURL(page, '/login');
 * ```
 */
export async function logoutViaUserMenu(
  page: Page,
  timeout = 10_000
): Promise<void> {
  const userMenuButton = page.locator('[data-cy="user-menu-button"]');
  
  if (await userMenuButton.isVisible({ timeout: 5000 }).catch(() => false)) {
    await userMenuButton.click();
    const logoutButton = page.locator('[data-cy="user-menu-logout"]');
    await logoutButton.waitFor({ state: 'visible', timeout: 5000 });
    await logoutButton.click();
    await waitForInertiaNavigation(page);
  } else {
    // Fallback: acessar rota diretamente
    await navigateTo(page, '/logout');
  }

  // Aguardar redirecionamento para login
  await waitForURL(page, /\/login/, timeout);
  await expectURL(page, '/login');
}

/**
 * Realiza logout através da sidebar
 * 
 * @param page - Página do Playwright
 * @param timeout - Timeout em milissegundos
 */
export async function logoutViaSidebar(
  page: Page,
  timeout = 10_000
): Promise<void> {
  const sidebarLogoutButton = page.locator('[data-cy="sidebar-logout"]');
  
  if (await sidebarLogoutButton.isVisible({ timeout: 5000 }).catch(() => false)) {
    await sidebarLogoutButton.click();
    await waitForInertiaNavigation(page);
  } else {
    // Fallback: usar menu do usuário ou rota direta
    await logoutViaUserMenu(page, timeout);
    return;
  }

  // Aguardar redirecionamento para login
  await waitForURL(page, /\/login/, timeout);
  await expectURL(page, '/login');
}

/**
 * Realiza logout usando qualquer método disponível
 * 
 * Tenta diferentes métodos de logout na ordem:
 * 1. Menu do usuário
 * 2. Sidebar
 * 3. Rota direta
 * 
 * @param page - Página do Playwright
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await logout(page);
 * ```
 */
export async function logout(
  page: Page,
  timeout = 10_000
): Promise<void> {
  // Tentar menu do usuário primeiro (mais comum)
  const userMenuButton = page.locator('[data-cy="user-menu-button"]');
  if (await userMenuButton.isVisible({ timeout: 2000 }).catch(() => false)) {
    await logoutViaUserMenu(page, timeout);
    return;
  }

  // Tentar sidebar
  const sidebarLogoutButton = page.locator('[data-cy="sidebar-logout"]');
  if (await sidebarLogoutButton.isVisible({ timeout: 2000 }).catch(() => false)) {
    await logoutViaSidebar(page, timeout);
    return;
  }

  // Fallback: rota direta
  await navigateTo(page, '/logout');
  await waitForURL(page, /\/login/, timeout);
  await expectURL(page, '/login');
}

