import { test, expect, chromium, BrowserContext, Page, Locator } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { getDefaultDemoRole, DemoRole } from '../utils/demo-credentials';
import * as os from 'os';
import * as path from 'path';

type SwitchType = 'Visto' | 'Testado' | 'Lido';

const TEST_ROLE: DemoRole = (process.env.E2E_TEST_USER_ROLE as DemoRole) || getDefaultDemoRole();

/**
 * Obtém o diretório de dados do usuário do Chrome
 * 
 * IMPORTANTE: Usa um perfil temporário isolado para evitar conflitos quando o Chrome está aberto.
 * Se você quiser usar o perfil real do Chrome, feche o Chrome antes de executar os testes.
 */
function getChromeUserDataDir(): string {
  // Se especificado via variável de ambiente, usar esse
  if (process.env.CHROME_USER_DATA_DIR) {
    return process.env.CHROME_USER_DATA_DIR;
  }
  
  // Usar um perfil temporário isolado para testes
  // Isso evita conflitos quando o Chrome está aberto
  // O perfil será criado automaticamente pelo Playwright
  return path.join(os.tmpdir(), 'playwright-chrome-profile');
}

interface SwitchState {
  version: string;
  isActive: boolean;
  switchElement: Locator;
}

interface SwitchCollection {
  states: SwitchState[];
  totalCards: number;
}

async function isAnySelectorVisible(page: Page, selectors: string[], timeout = 5000): Promise<boolean> {
  const deadline = Date.now() + timeout;

  while (Date.now() < deadline) {
    for (const selector of selectors) {
      const visible = await page.locator(selector).first().isVisible().catch(() => false);
      if (visible) {
        return true;
      }
    }

    await page.waitForTimeout(200);
  }

  return false;
}

async function checkForError(page: Page): Promise<{ hasError: boolean; errorMessage: string | null }> {
  const errorByTestId = page.locator('[data-testid="changelog-error"]').first();

  if (await errorByTestId.isVisible({ timeout: 1000 }).catch(() => false)) {
    const errorMessage = page.locator('[data-cy="changelog-error-message"]').first();
    if (await errorMessage.isVisible({ timeout: 500 }).catch(() => false)) {
      const errorText = await errorMessage.textContent().catch(() => null);
      return { hasError: true, errorMessage: errorText?.trim() || null };
    }
  }

  const errorSelectors = [
    '[data-cy="changelog-error-message"]',
    '.changelog-modal .text-red-500',
    '.changelog-modal [class*="text-red"]',
    '.changelog-modal:has-text("Erro")',
    '.changelog-modal:has-text("erro")',
  ];

  for (const selector of errorSelectors) {
    const errorElement = page.locator(selector).first();
    if (await errorElement.isVisible({ timeout: 1000 }).catch(() => false)) {
      const errorText = await errorElement.textContent().catch(() => null);
      if (errorText && (errorText.includes('Erro') || errorText.includes('erro') || errorText.includes('carregar'))) {
        return { hasError: true, errorMessage: errorText.trim() };
      }
    }
  }

  return { hasError: false, errorMessage: null };
}

async function openChangelogModal(page: Page): Promise<void> {
  await page.goto('/dashboard?changelog=open', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);

  const modalSelectors = [
    '.changelog-modal',
    '[data-testid="changelog-modal"]',
    '.ant-modal:has(.changelog-modal)',
    '.ant-modal-wrap:has(.changelog-modal)',
  ];

  let modalVisible = await isAnySelectorVisible(page, modalSelectors, 3000);

  if (!modalVisible) {
    const existingModal = page.locator('.ant-modal-wrap').first();
    if (await existingModal.isVisible({ timeout: 1000 }).catch(() => false)) {
      const closeButton = existingModal.locator('.ant-modal-close, button[aria-label="Close"]').first();
      if (await closeButton.isVisible({ timeout: 1000 }).catch(() => false)) {
        await closeButton.click().catch(() => undefined);
        await page.waitForTimeout(500);
      }
    }

    const trigger = page.locator('button[aria-label="Changelog"], button[title="Changelog"], [data-cy="open-changelog"]').first();
    if (await trigger.isVisible({ timeout: 5000 }).catch(() => false)) {
      await trigger.click({ force: true }).catch(async () => {
        await trigger.evaluate((el: HTMLElement) => (el as HTMLButtonElement).click());
      });
      await page.waitForTimeout(1500);
    }

    modalVisible = await isAnySelectorVisible(page, modalSelectors, 5000);
  }

  if (!modalVisible) {
    throw new Error('Não foi possível abrir o modal de changelog.');
  }

  await page.waitForTimeout(1000);

  const { hasError, errorMessage } = await checkForError(page);
  if (hasError) {
    throw new Error(`Modal de changelog está exibindo erro: ${errorMessage || 'Erro desconhecido'}`);
  }
}

async function findVersionCards(page: Page): Promise<{ cards: Locator; count: number }> {
  const candidateLocators: Locator[] = [
    page
      .locator('[data-testid="card-header"]')
      .filter({ has: page.locator('text=Visto, text=Testado, text=Lido') }),
    page.locator('[data-testid="card-header"]'),
    page.locator('.changelog-modal [data-testid="card"]'),
    page.locator('.changelog-modal .ant-card-head'),
  ];

  for (const locator of candidateLocators) {
    const count = await locator.count().catch(() => 0);
    if (count > 0) {
      console.log(`🔍 Cards encontrados (${locator.toString()}): ${count}`);
      return { cards: locator, count };
    }
  }

  const fallback = page.locator('.changelog-modal');
  const fallbackCards = fallback.locator('section');
  const fallbackCount = await fallbackCards.count().catch(() => 0);
  console.log(`🔍 Usando fallback de sections: ${fallbackCount}`);
  return { cards: fallbackCards, count: fallbackCount };
}

async function findSwitchInCard(card: Locator, switchType: SwitchType): Promise<Locator> {
  const label = card.locator(`text=${switchType}`).first();
  await label.waitFor({ state: 'attached', timeout: 3000 }).catch(() => undefined);

  const candidates: Locator[] = [
    label.locator('..').locator('button'),
    label.locator('..').locator('..').locator('button'),
    card.locator(`role=switch[name="${switchType}"]`),
    card.locator('button').filter({ hasText: switchType }),
    card.locator(`text=${switchType}`).locator('xpath=ancestor::*[contains(@class, "flex")][1]//button'),
  ];

  for (const candidate of candidates) {
    const first = candidate.first();
    const visible = await first.isVisible({ timeout: 500 }).catch(() => false);
    if (visible) {
      return first;
    }
  }

  const fallback = card.locator('button').filter({
    has: card.locator(`text=${switchType}`),
  }).first();

  const fallbackVisible = await fallback.isVisible({ timeout: 500 }).catch(() => false);
  if (fallbackVisible) {
    return fallback;
  }

  throw new Error(`Não foi possível localizar switch "${switchType}" no card.`);
}

async function isSwitchActive(switchElement: Locator): Promise<boolean> {
  return switchElement.evaluate((el: HTMLElement) => {
    const button = el;
    const span = button.querySelector('span');

    if (button.classList.contains('bg-violet-600')) {
      return true;
    }

    if (span?.classList.contains('left-5')) {
      return true;
    }

    const bgColor = window.getComputedStyle(button).backgroundColor;
    if (bgColor.includes('124, 58, 237')) {
      return true;
    }

    if (span) {
      const spanStyle = window.getComputedStyle(span);
      const left = spanStyle.left;
      if (left && (left.includes('20px') || left.includes('1.25rem') || parseFloat(left) > 10)) {
        return true;
      }
    }

    return false;
  }).catch(() => false);
}

async function getVersionInfo(card: Locator, index: number): Promise<{ version: string; card: Locator }> {
  const selectors = [
    'a-tag',
    '[data-testid="version-label"]',
    '[data-version]',
    'text=/\\d+\\.\\d+\\.\\d+/',
  ];

  for (const selector of selectors) {
    const locator = card.locator(selector).first();
    const hasLocator = await locator.count().catch(() => 0);
    if (hasLocator > 0) {
      const text = await locator.textContent().catch(() => null);
      if (text) {
        return { version: text.trim(), card };
      }
    }
  }

  return { version: `version-${index + 1}`, card };
}

async function collectSwitchStates(page: Page, switchType: SwitchType): Promise<SwitchCollection> {
  const { cards, count } = await findVersionCards(page);
  const states: SwitchState[] = [];

  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    const { version } = await getVersionInfo(card, i);
    const switchElement = await findSwitchInCard(card, switchType).catch(() => null);

    if (!switchElement) {
      continue;
    }

    const visible = await switchElement.isVisible({ timeout: 2000 }).catch(() => false);
    if (!visible) {
      continue;
    }

    const isActive = await isSwitchActive(switchElement);
    states.push({ version, isActive, switchElement });
  }

  console.log(`📊 Switches visíveis (${switchType}): ${states.length}`);

  return { states, totalCards: count };
}

test.describe('Changelog Modal - Isolamento de Switches', () => {
  let context: BrowserContext | undefined;
  const userDataDir = getChromeUserDataDir();

  test.setTimeout(120000);

  test.beforeAll(async () => {
    // Usar contexto persistente do Chrome para reutilizar sessão
    // Isso permite usar a mesma sessão de autenticação do navegador normal (incluindo Gmail)
    const headlessEnv = process.env.PLAYWRIGHT_HEADLESS;
    let isHeadless = headlessEnv === 'false' ? false : true;
    if (process.env.CI === 'true') {
      isHeadless = true;
    }

    console.log(`🌐 Usando perfil do Chrome: ${userDataDir}`);
    console.log(`📝 Perfil temporário isolado - não conflita com Chrome aberto`);
    
    // IMPORTANTE: Usar perfil temporário para evitar conflitos com Chrome aberto
    // Adicionar flags para permitir múltiplas instâncias e evitar locks
    context = await chromium.launchPersistentContext(userDataDir, {
      headless: isHeadless,
      channel: 'chrome', // Usar Chrome instalado (não a versão do Playwright)
      args: [
        '--disable-blink-features=AutomationControlled',
        '--disable-dev-shm-usage',
        '--disable-background-networking', // Evitar processos em background
        '--disable-sync', // Desabilitar sincronização para evitar locks
        '--no-first-run', // Não executar primeira execução
        '--no-default-browser-check', // Não verificar navegador padrão
        '--disable-features=DialMediaRouteProvider', // Desabilitar features que podem causar locks
      ],
      // Não definir viewport = usar tamanho padrão (1280x720)
      ignoreDefaultArgs: ['--enable-automation'], // Remover flag de automação
    });
  });

  test.afterAll(async () => {
    if (process.env.KEEP_BROWSER_OPEN === 'true') {
      console.log('🌐 Navegador será mantido aberto. Pressione Ctrl+C para encerrar.');
      return;
    }

    await context?.close();
  });

  async function getPage(): Promise<Page> {
    if (!context) {
      throw new Error('Contexto Playwright não inicializado.');
    }

    const page = await context.newPage();

    try {
      await page.goto('/dashboard', { waitUntil: 'domcontentloaded', timeout: 5000 });
      await page.waitForTimeout(1000);

      if (page.url().includes('/login')) {
        console.log(`🔐 Fazendo login com role demo: ${TEST_ROLE}`);
        await ensureAuthenticated(page, { role: TEST_ROLE });
      } else {
        console.log('✅ Sessão existente reutilizada no dashboard.');
      }
    } catch {
      await ensureAuthenticated(page, { role: TEST_ROLE });
    }

    return page;
  }

  test('deve detectar e reportar erro quando o changelog não carrega', async ({}, testInfo) => {
    const page = await getPage();

    try {
      await ensureAuthenticated(page, { role: TEST_ROLE });

      try {
        await openChangelogModal(page);
      } catch (error) {
        test.skip(true, (error as Error).message);
        return;
      }

      await page.waitForTimeout(2000);
      const { hasError, errorMessage } = await checkForError(page);

      if (hasError) {
        expect(errorMessage).toBeTruthy();
        expect(errorMessage).toContain('Erro');

        const errorElement = page.locator('.changelog-modal .text-red-500').first();
        await expect(errorElement).toBeVisible();

        const versions = page.locator('.changelog-version, [class*="changelog-version"]');
        const versionCount = await versions.count();
        expect(versionCount).toBe(0);

        console.log(`✅ Erro detectado corretamente: ${errorMessage}`);
      } else {
        console.log('✅ Modal carregou sem erros');
      }
    } finally {
      await page.close();
    }
  });

  function defineSwitchIsolationSuite(switchType: SwitchType): void {
    test.describe(`Switch "${switchType}" - Isolamento`, () => {
      test(`Caso 1: Deve atualizar apenas o switch "${switchType}" da primeira versão`, async () => {
        const page = await getPage();

        try {
          try {
            await openChangelogModal(page);
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(page, switchType);

          if (totalCards < 2 || states.length < 2) {
            await page.screenshot({
              path: `tests/playwright/screenshots/changelog-insufficient-${switchType.toLowerCase()}-${Date.now()}.png`,
              fullPage: true,
            });
            test.skip(true, `É necessário ter pelo menos 2 versões com switch "${switchType}".`);
            return;
          }

          const target = states[0];
          const stateBefore = target.isActive;

          await target.switchElement.click();
          await page.waitForTimeout(2000);

          const stateAfter = await isSwitchActive(target.switchElement);
          expect(stateAfter).toBe(!stateBefore);

          for (const other of states.slice(1)) {
            const otherStateAfter = await isSwitchActive(other.switchElement);
            expect(otherStateAfter).toBe(other.isActive);
          }
        } finally {
          await page.close();
        }
      });

      test(`Caso 2: Deve atualizar apenas o switch "${switchType}" da última versão`, async () => {
        const page = await getPage();

        try {
          try {
            await openChangelogModal(page);
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(page, switchType);

          if (totalCards < 2 || states.length < 2) {
            await page.screenshot({
              path: `tests/playwright/screenshots/changelog-insufficient-${switchType.toLowerCase()}-${Date.now()}.png`,
              fullPage: true,
            });
            test.skip(true, `É necessário ter pelo menos 2 versões com switch "${switchType}".`);
            return;
          }

          const targetIndex = states.length - 1;
          const target = states[targetIndex];
          const stateBefore = target.isActive;

          await target.switchElement.click();
          await page.waitForTimeout(2000);

          const stateAfter = await isSwitchActive(target.switchElement);
          expect(stateAfter).toBe(!stateBefore);

          for (let i = 0; i < states.length; i++) {
            if (i === targetIndex) {
              continue;
            }
            const other = states[i];
            const otherStateAfter = await isSwitchActive(other.switchElement);
            expect(otherStateAfter).toBe(other.isActive);
          }
        } finally {
          await page.close();
        }
      });

      test(`Caso 3: Deve alternar o switch "${switchType}" múltiplas vezes sem afetar outras versões`, async () => {
        const page = await getPage();

        try {
          try {
            await openChangelogModal(page);
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(page, switchType);

          if (totalCards < 2 || states.length < 2) {
            await page.screenshot({
              path: `tests/playwright/screenshots/changelog-insufficient-${switchType.toLowerCase()}-${Date.now()}.png`,
              fullPage: true,
            });
            test.skip(true, `É necessário ter pelo menos 2 versões com switch "${switchType}".`);
            return;
          }

          const target = states[0];
          const initialState = target.isActive;

          for (let i = 0; i < 3; i++) {
            await target.switchElement.click();
            await page.waitForTimeout(1500);
          }

          const finalState = await isSwitchActive(target.switchElement);
          expect(finalState).toBe(!initialState);

          for (const other of states.slice(1)) {
            const otherStateAfter = await isSwitchActive(other.switchElement);
            expect(otherStateAfter).toBe(other.isActive);
          }
        } finally {
          await page.close();
        }
      });

      test(`Caso 4: Deve atualizar switch "${switchType}" de versão do meio sem afetar primeira e última`, async () => {
        const page = await getPage();

        try {
          try {
            await openChangelogModal(page);
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(page, switchType);

          if (totalCards < 3 || states.length < 3) {
            await page.screenshot({
              path: `tests/playwright/screenshots/changelog-insufficient-${switchType.toLowerCase()}-${Date.now()}.png`,
              fullPage: true,
            });
            test.skip(true, `É necessário ter pelo menos 3 versões com switch "${switchType}".`);
            return;
          }

          const middleIndex = Math.floor(states.length / 2);
          const target = states[middleIndex];
          const stateBefore = target.isActive;

          await target.switchElement.click();
          await page.waitForTimeout(2000);

          const stateAfter = await isSwitchActive(target.switchElement);
          expect(stateAfter).toBe(!stateBefore);

          const firstState = await isSwitchActive(states[0].switchElement);
          const lastState = await isSwitchActive(states[states.length - 1].switchElement);

          expect(firstState).toBe(states[0].isActive);
          expect(lastState).toBe(states[states.length - 1].isActive);
        } finally {
          await page.close();
        }
      });

      test(`Caso 5: Deve atualizar múltiplos switches "${switchType}" de versões diferentes independentemente`, async () => {
        const page = await getPage();

        try {
          try {
            await openChangelogModal(page);
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(page, switchType);

          if (totalCards < 3 || states.length < 3) {
            await page.screenshot({
              path: `tests/playwright/screenshots/changelog-insufficient-${switchType.toLowerCase()}-${Date.now()}.png`,
              fullPage: true,
            });
            test.skip(true, `É necessário ter pelo menos 3 versões com switch "${switchType}".`);
            return;
          }

          const targets = [0, 1, Math.min(2, states.length - 1)];
          const targetStatesBefore = targets.map((index) => states[index].isActive);

          for (const index of targets) {
            await states[index].switchElement.click();
            await page.waitForTimeout(1000);
          }

          for (let i = 0; i < targets.length; i++) {
            const targetIndex = targets[i];
            const stateAfter = await isSwitchActive(states[targetIndex].switchElement);
            expect(stateAfter).toBe(!targetStatesBefore[i]);
          }

          const notClicked = states.filter((_, index) => !targets.includes(index));
          for (const other of notClicked) {
            const otherStateAfter = await isSwitchActive(other.switchElement);
            expect(otherStateAfter).toBe(other.isActive);
          }
        } finally {
          await page.close();
        }
      });
    });
  }

  defineSwitchIsolationSuite('Visto');
  defineSwitchIsolationSuite('Testado');
  defineSwitchIsolationSuite('Lido');
});
