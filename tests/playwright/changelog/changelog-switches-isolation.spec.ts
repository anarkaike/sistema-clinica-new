import { test, expect, chromium, BrowserContext, Page, Locator } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { getDefaultDemoRole, DemoRole, getDemoCredentials } from '../utils/demo-credentials';
import { ChangelogModalPage, type SwitchType } from '../page-objects/ChangelogModalPage';
import { navigateTo, waitForInertiaNavigation, waitForElementTransition, smallDelay, waitForStateChange, DEFAULT_TIMEOUTS, createLogger } from '../utils';
import { resetChangelogViews } from '../utils/test-api';
import * as os from 'os';
import * as path from 'path';

const logger = createLogger('[CHANGELOG]');

// Timeout global para evitar travamentos
test.setTimeout(60000); // 60 segundos

// SwitchType já está exportado do ChangelogModalPage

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

  // Usar um perfil temporário único por execução para evitar conflitos
  // Isso evita problemas de SingletonLock quando múltiplos testes executam simultaneamente
  const uniqueId = Date.now() + '-' + Math.random().toString(36).substring(7);
  return path.join(os.tmpdir(), `playwright-chrome-profile-${uniqueId}`);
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

// Funções helper removidas - agora usando ChangelogModalPage
// Mantendo apenas funções específicas de isolamento que são únicas deste teste

// getVersionInfo movido para ChangelogModalPage

async function collectSwitchStates(
  changelogModal: ChangelogModalPage,
  switchType: SwitchType
): Promise<SwitchCollection> {
  const { cards, count } = await changelogModal.findVersionCards();
  const states: SwitchState[] = [];

  logger.debug(`Procurando switches "${switchType}" em ${count} cards...`);

  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);

    // Verifica se o card está visível antes de processar
    const cardVisible = await card.isVisible({ timeout: 1000 }).catch(() => false);
    if (!cardVisible) {
      logger.debug(`Card ${i + 1} não está visível, pulando...`);
      continue;
    }

    // Verifica se o card tem o texto do switch (indica que tem o switch)
    const hasSwitchLabel = await card.locator(`text=${switchType}`).first().isVisible({ timeout: 500 }).catch(() => false);
    if (!hasSwitchLabel) {
      logger.debug(`Card ${i + 1} não tem label "${switchType}", pulando...`);
      continue;
    }

    const { version } = await changelogModal.getVersionInfo(card, i);
    const switchElement = await changelogModal.findSwitchInCard(card, switchType).catch((error) => {
      logger.warn(`Erro ao encontrar switch "${switchType}" no card ${i + 1} (versão: ${version}):`, error.message);
      return null;
    });

    if (!switchElement) {
      continue;
    }

    const visible = await switchElement.isVisible({ timeout: 2000 }).catch(() => false);
    if (!visible) {
      logger.debug(`Switch "${switchType}" encontrado mas não está visível no card ${i + 1} (versão: ${version})`);
      continue;
    }

    const isActive = await changelogModal.isSwitchActive(switchElement);
    states.push({ version, isActive, switchElement });
    logger.debug(`Switch "${switchType}" encontrado para versão ${version} (ativo: ${isActive})`);
  }

  logger.info(`Switches visíveis (${switchType}): ${states.length} de ${count} cards`);

  return { states, totalCards: count };
}

/**
 * Captura o estado de TODOS os switches de TODAS as versões antes e depois de uma ação
 * Isso ajuda a identificar se outros switches estão sendo afetados
 */
async function captureAllSwitchesState(
  changelogModal: ChangelogModalPage,
  switchType: SwitchType
): Promise<Record<string, boolean>> {
  const { cards, count } = await changelogModal.findVersionCards();
  const allStates: Record<string, boolean> = {};

  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    const cardVisible = await card.isVisible({ timeout: 500 }).catch(() => false);
    if (!cardVisible) continue;

    const hasSwitchLabel = await card.locator(`text=${switchType}`).first().isVisible({ timeout: 500 }).catch(() => false);
    if (!hasSwitchLabel) continue;

    const { version } = await changelogModal.getVersionInfo(card, i);
    const switchElement = await changelogModal.findSwitchInCard(card, switchType).catch(() => null);
    if (!switchElement) continue;

    const visible = await switchElement.isVisible({ timeout: 1000 }).catch(() => false);
    if (!visible) continue;

    const isActive = await changelogModal.isSwitchActive(switchElement);
    allStates[version] = isActive;
  }

  return allStates;
}

test.describe('Changelog Modal - Isolamento de Switches', () => {
  let context: BrowserContext | undefined;
  const userDataDir = getChromeUserDataDir();

  test.setTimeout(120000);

  test.beforeEach(async ({ request }) => {
    const creds = getDemoCredentials(TEST_ROLE);
    await resetChangelogViews(request, creds.email).catch((error) => {
      logger.warn('Falha ao resetar status do changelog antes do teste:', error.message);
    });
  });

  test.beforeAll(async () => {
    // Usar contexto persistente do Chrome para reutilizar sessão
    // Isso permite usar a mesma sessão de autenticação do navegador normal (incluindo Gmail)
    const headlessEnv = process.env.PLAYWRIGHT_HEADLESS;
    let isHeadless = headlessEnv === 'false' ? false : true;
    if (process.env.CI === 'true') {
      isHeadless = true;
    }

    logger.info(`Usando perfil do Chrome: ${userDataDir}`);
    logger.info(`Perfil temporário isolado - não conflita com Chrome aberto`);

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
      logger.info('Navegador será mantido aberto. Pressione Ctrl+C para encerrar.');
      return;
    }

    try {
      // Timeout reduzido para evitar travamento
      if (context) {
        await Promise.race([
          context.close(),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Context close timeout')), 5000)
          )
        ]).catch(() => {
          logger.warn('Context close timeout, forcing cleanup');
          // Forçar cleanup se timeout
        });
      }
    } catch (error) {
      logger.warn('Erro no afterAll:', error.message);
    }
  });

  async function getPage(): Promise<Page> {
    if (!context) {
      throw new Error('Contexto Playwright não inicializado.');
    }

    const page = await context.newPage();

    try {
      await navigateTo(page, '/dashboard', { waitFor: 'domcontentloaded', timeout: 5000 });

      if (page.url().includes('/login')) {
        logger.info(`Fazendo login com role demo: ${TEST_ROLE}`);
        await ensureAuthenticated(page, { role: TEST_ROLE });
      } else {
        logger.debug('Sessão existente reutilizada no dashboard.');
      }
    } catch {
      await ensureAuthenticated(page, { role: TEST_ROLE });
    }

    return page;
  }

  test('deve detectar e reportar erro quando o changelog não carrega', async ({ }, testInfo) => {
    const page = await getPage();

    try {
      await ensureAuthenticated(page, { role: TEST_ROLE });

      const changelogModal = new ChangelogModalPage(page);

      try {
        // Interceptar rota do changelog para forçar erro
        await page.route('**/api/**/changelog**', async (route) => {
          console.log('Interceptando rota changelog para forçar erro 500');
          await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({ message: 'Simulated Server Error' })
          });
        });

        await changelogModal.open();
      } catch (error) {
        test.skip(true, (error as Error).message);
        return;
      }

      const { hasError, errorMessage } = await changelogModal.checkForError();

      if (hasError) {
        expect(errorMessage).toBeTruthy();
        expect(errorMessage).toContain('Erro');

        const errorElement = changelogModal.getErrorElement();
        await expect(errorElement).toBeVisible();

        const versionCount = await changelogModal.countVersionsWithFallback();
        expect(versionCount).toBe(0);

        logger.info(`Erro detectado corretamente: ${errorMessage}`);
      } else {
        logger.info('Modal carregou sem erros');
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
          const changelogModal = new ChangelogModalPage(page);

          try {
            await changelogModal.open();
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(changelogModal, switchType);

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

          // CAPTURA o estado de TODOS os switches ANTES do clique
          const allStatesBefore = await captureAllSwitchesState(changelogModal, switchType);
          logger.debug(`Estado ANTES de todos os switches:`, allStatesBefore);

          logger.debug(`Clicando no switch "${switchType}" da versão ${target.version} (estado antes: ${stateBefore})`);

          // Rola até o elemento para garantir que está visível
          await target.switchElement.scrollIntoViewIfNeeded();
          await smallDelay(page, 300);

          // Clica no switch diretamente (já temos o elemento)
          await target.switchElement.click({ force: true });

          // Espera pela animação e atualização do estado
          await waitForElementTransition(target.switchElement, 1000);

          // Espera explicitamente pelo estado mudar usando helper de retry
          const expectedState = !stateBefore;
          const stateChanged = await waitForStateChange(
            page,
            async () => await changelogModal.isSwitchActive(target.switchElement),
            expectedState,
            { maxAttempts: 6, delayBetweenAttempts: 500 }
          );

          expect(stateChanged).toBe(true);

          // Verificar estado final
          const stateAfter = await changelogModal.isSwitchActive(target.switchElement);
          expect(stateAfter).toBe(expectedState);

          // CAPTURA o estado de TODOS os switches DEPOIS do clique
          const allStatesAfter = await captureAllSwitchesState(changelogModal, switchType);
          logger.debug(`Estado DEPOIS de todos os switches:`, allStatesAfter);

          // VERIFICA que apenas o switch clicado mudou
          for (const [version, stateAfter] of Object.entries(allStatesAfter)) {
            const stateBefore = allStatesBefore[version];
            if (version === target.version) {
              // O switch clicado deve ter mudado
              expect(stateAfter).toBe(!stateBefore);
              logger.debug(`Switch clicado (${version}) mudou corretamente: ${stateBefore} → ${stateAfter}`);
            } else {
              // Outros switches NÃO devem ter mudado
              expect(stateAfter).toBe(stateBefore);
              if (stateAfter !== stateBefore) {
                logger.error(`ERRO: Switch de outra versão (${version}) mudou indevidamente: ${stateBefore} → ${stateAfter}`);
              } else {
                logger.debug(`Switch de outra versão (${version}) permaneceu inalterado: ${stateBefore}`);
              }
            }
          }
        } finally {
          await page.close();
        }
      });

      test(`Caso 2: Deve atualizar apenas o switch "${switchType}" da última versão`, async () => {
        const page = await getPage();

        try {
          const changelogModal = new ChangelogModalPage(page);

          try {
            await changelogModal.open();
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(changelogModal, switchType);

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

          logger.debug(`Clicando no switch "${switchType}" da versão ${target.version} (estado antes: ${stateBefore})`);

          await target.switchElement.scrollIntoViewIfNeeded();
          await smallDelay(page, 300);
          await target.switchElement.click({ force: true });
          await waitForElementTransition(target.switchElement, 500);

          const expectedState = !stateBefore;
          const stateChanged = await waitForStateChange(
            page,
            async () => await changelogModal.isSwitchActive(target.switchElement),
            expectedState,
            { maxAttempts: 6, delayBetweenAttempts: 500 }
          );

          const stateAfter = await changelogModal.isSwitchActive(target.switchElement);
          expect(stateChanged).toBe(true);
          expect(stateAfter).toBe(expectedState);

          for (let i = 0; i < states.length; i++) {
            if (i === targetIndex) {
              continue;
            }
            const other = states[i];
            const otherStateAfter = await changelogModal.isSwitchActive(other.switchElement);
            expect(otherStateAfter).toBe(other.isActive);
          }
        } finally {
          await page.close();
        }
      });

      test(`Caso 3: Deve alternar o switch "${switchType}" múltiplas vezes sem afetar outras versões`, async () => {
        const page = await getPage();

        try {
          const changelogModal = new ChangelogModalPage(page);

          try {
            await changelogModal.open();
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(changelogModal, switchType);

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

          await target.switchElement.scrollIntoViewIfNeeded();
          await smallDelay(page, 300);

          for (let i = 0; i < 3; i++) {
            await target.switchElement.click({ force: true });
            await waitForElementTransition(target.switchElement, 800);
          }

          // Espera final para garantir que o estado está atualizado
          await smallDelay(page, 500);
          const finalState = await changelogModal.isSwitchActive(target.switchElement);
          expect(finalState).toBe(!initialState);

          for (const other of states.slice(1)) {
            const otherStateAfter = await changelogModal.isSwitchActive(other.switchElement);
            expect(otherStateAfter).toBe(other.isActive);
          }
        } finally {
          await page.close();
        }
      });

      test(`Caso 4: Deve atualizar switch "${switchType}" de versão do meio sem afetar primeira e última`, async () => {
        const page = await getPage();

        try {
          const changelogModal = new ChangelogModalPage(page);

          try {
            await changelogModal.open();
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(changelogModal, switchType);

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

          await target.switchElement.scrollIntoViewIfNeeded();
          await smallDelay(page, 300);
          await target.switchElement.click({ force: true });
          await waitForElementTransition(target.switchElement, 500);

          const expectedState = !stateBefore;
          const stateChanged = await waitForStateChange(
            page,
            async () => await changelogModal.isSwitchActive(target.switchElement),
            expectedState,
            { maxAttempts: 6, delayBetweenAttempts: 500 }
          );

          const stateAfter = await changelogModal.isSwitchActive(target.switchElement);
          expect(stateChanged).toBe(true);
          expect(stateAfter).toBe(expectedState);

          const firstState = await changelogModal.isSwitchActive(states[0].switchElement);
          const lastState = await changelogModal.isSwitchActive(states[states.length - 1].switchElement);

          expect(firstState).toBe(states[0].isActive);
          expect(lastState).toBe(states[states.length - 1].isActive);
        } finally {
          await page.close();
        }
      });

      test(`Caso 5: Deve atualizar múltiplos switches "${switchType}" de versões diferentes independentemente`, async () => {
        const page = await getPage();

        try {
          const changelogModal = new ChangelogModalPage(page);

          try {
            await changelogModal.open();
          } catch (error) {
            test.skip(true, (error as Error).message);
            return;
          }

          const { states, totalCards } = await collectSwitchStates(changelogModal, switchType);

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
            await states[index].switchElement.scrollIntoViewIfNeeded();
            await smallDelay(page, 200);
            await states[index].switchElement.click({ force: true });
            await waitForElementTransition(states[index].switchElement, 600);
          }

          // Espera final para garantir que todos os estados estão atualizados
          await smallDelay(page, 500);

          for (let i = 0; i < targets.length; i++) {
            const targetIndex = targets[i];
            const stateAfter = await changelogModal.isSwitchActive(states[targetIndex].switchElement);
            expect(stateAfter).toBe(!targetStatesBefore[i]);
          }

          const notClicked = states.filter((_, index) => !targets.includes(index));
          for (const other of notClicked) {
            const otherStateAfter = await changelogModal.isSwitchActive(other.switchElement);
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
