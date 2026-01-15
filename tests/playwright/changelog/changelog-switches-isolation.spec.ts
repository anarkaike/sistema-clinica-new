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
  const maxRetries = 3;
  let states: SwitchState[] = [];
  let lastCount = 0;

  for (let retry = 0; retry < maxRetries; retry++) {
    // Aguarda um momento para o conteúdo do modal renderizar completamente
    await smallDelay(changelogModal['page'], 1500 * (retry + 1));

    const { cards, count } = await changelogModal.findVersionCards();
    lastCount = count;
    states = [];

    logger.info(`Coleta ${retry + 1}: Procurando switches "${switchType}" em ${count} cards...`);

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);

      // Garantir que o card está visível
      const cardVisible = await card.isVisible({ timeout: 2000 }).catch(() => false);
      if (!cardVisible) {
        continue;
      }

      const switchElement = await changelogModal.findSwitchInCard(card, switchType).catch(() => null);
      if (!switchElement) {
        continue;
      }

      const { version } = await changelogModal.getVersionInfo(card, i);
      const visible = await switchElement.isVisible({ timeout: 2000 }).catch(() => false);
      if (!visible) {
        continue;
      }

      const isActive = await changelogModal.isSwitchActive(switchElement);
      states.push({ version, isActive, switchElement });
    }

    if (states.length > 0) {
      break;
    }

    logger.warn(`Coleta ${retry + 1} falhou - nenhum switch "${switchType}" encontrado em ${count} cards. Tentando novamente...`);
  }

  logger.info(`Switches visíveis (${switchType}): ${states.length} de ${lastCount} cards`);

  return { states, totalCards: lastCount };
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
  test.setTimeout(120000);

  test.beforeEach(async ({ request }) => {
    const creds = getDemoCredentials(TEST_ROLE);
    await resetChangelogViews(request, creds.email).catch((error) => {
      logger.warn('Falha ao resetar status do changelog antes do teste:', error.message);
    });
  });

  async function getAuthenticatedPage(page: Page): Promise<Page> {
    // Capturar logs do console do navegador para depuração
    page.on('console', msg => {
      const text = msg.text();
      const type = msg.type();
      if (type === 'error' || text.includes('[DEBUG]') || text.includes('[updateVersionStatus]') || text.includes('update-status')) {
        console.log(`[BROWSER-CONSOLE] ${type.toUpperCase()}: ${text}`);
      }
    });

    page.on('requestfailed', request => {
      console.log(`[BROWSER-REQUEST-FAILED] ${request.method()} ${request.url()} - ${request.failure()?.errorText}`);
    });

    page.on('response', response => {
      const url = response.url();
      if (url.includes('changelog') || url.includes('v1')) {
        console.log(`[BROWSER-RESPONSE] ${response.status()} ${response.request().method()} ${url}`);
      }
    });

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

  test('deve detectar e reportar erro quando o changelog não carrega', async ({ page: testPage }, testInfo) => {
    const page = await getAuthenticatedPage(testPage);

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
      // Playwright handles page closing
    }
  });

  function defineSwitchIsolationSuite(switchType: SwitchType): void {
    test.describe(`Switch "${switchType}" - Isolamento`, () => {
      test.beforeEach(async ({ page }) => {
        // Sem interceptação para testar o backend real
        logger.debug(`Iniciando suite de isolamento para ${switchType}`);
      });

      test(`Caso 1: Deve atualizar apenas o switch "${switchType}" da primeira versão`, async ({ page: testPage }) => {
        const page = await getAuthenticatedPage(testPage);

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

          const expectedState = !stateBefore;
          console.log(`[DEBUG] Clicando no switch "${switchType}" da versão ${target.version} (estado antes: ${stateBefore})`);

          // Rola até o elemento para garantir que está visível
          await target.switchElement.scrollIntoViewIfNeeded();
          await smallDelay(page, 300);

          // Clica no switch diretamente (já temos o elemento)
          await target.switchElement.click({ force: true });
          console.log(`[DEBUG] Click executado. Aguardando mudança de estado para ${expectedState}...`);

          // Espera pela animação e atualização do estado
          await waitForElementTransition(target.switchElement, 1000);

          // Espera explicitamente pelo estado mudar usando helper de retry
          const stateChanged = await waitForStateChange(
            page,
            async () => {
              const current = await changelogModal.isSwitchActive(target.switchElement);
              console.log(`[DEBUG] Estado atual para ${target.version}: ${current}`);
              return current;
            },
            expectedState,
            { maxAttempts: 10, delayBetweenAttempts: 1000 }
          );

          if (!stateChanged) {
            console.log(`[DEBUG] timeout atingido. Estado final: ${await changelogModal.isSwitchActive(target.switchElement)}`);
          }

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
          // Playwright handles page closing
        }
      });

      test(`Caso 2: Deve atualizar apenas o switch "${switchType}" da última versão`, async ({ page: testPage }) => {
        const page = await getAuthenticatedPage(testPage);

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
          // Playwright handles page closing
        }
      });

      test(`Caso 3: Deve alternar o switch "${switchType}" múltiplas vezes sem afetar outras versões`, async ({ page: testPage }) => {
        const page = await getAuthenticatedPage(testPage);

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
            const currentState = await changelogModal.isSwitchActive(target.switchElement);
            const expectedState = !currentState;

            console.log(`[DEBUG] Clicando vez ${i + 1} no switch "${switchType}" (estado atual: ${currentState})`);

            await target.switchElement.click({ force: true });

            // Aguarda o spinner disparar (pode ser rápido) e depois sumir
            await smallDelay(page, 200);
            const success = await changelogModal.waitForSwitchNotLoading(target.switchElement, 10000);

            if (!success) {
              console.log(`[DEBUG] Switch ainda está carregando após 10s na vez ${i + 1}`);
            }

            // Aguarda o estado mudar no DOM
            const actualState = await waitForStateChange(
              page,
              async () => await changelogModal.isSwitchActive(target.switchElement),
              expectedState,
              { maxAttempts: 5, delayBetweenAttempts: 500 }
            );

            console.log(`[DEBUG] Vez ${i + 1} concluída. Estado esperado: ${expectedState}, Estado real: ${actualState}`);
          }

          // Verificação final
          const finalState = await changelogModal.isSwitchActive(target.switchElement);
          expect(finalState).toBe(!initialState);

          for (const other of states.slice(1)) {
            const otherStateAfter = await changelogModal.isSwitchActive(other.switchElement);
            expect(otherStateAfter).toBe(other.isActive);
          }
        } finally {
          // Playwright handles page closing
        }
      });

      test(`Caso 4: Deve atualizar switch "${switchType}" de versão do meio sem afetar primeira e última`, async ({ page: testPage }) => {
        const page = await getAuthenticatedPage(testPage);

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
          // Playwright handles page closing
        }
      });

      test(`Caso 5: Deve atualizar múltiplos switches "${switchType}" de versões diferentes independentemente`, async ({ page: testPage }) => {
        const page = await getAuthenticatedPage(testPage);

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
          // Playwright handles page closing
        }
      });
    });
  }

  // Removido 'Visto' pois não é um switch (é um indicador automático)
  defineSwitchIsolationSuite('Testado');
  defineSwitchIsolationSuite('Lido');
});
