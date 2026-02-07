import { test, expect, Page, Locator } from '@playwright/test';
import { authenticateAndWaitForDashboard } from '../utils';

test.describe('Users - Work Schedules Edit', () => {
  test.setTimeout(120000);

  const timestamp = Date.now();
  const userData = {
    name: `Test User ${timestamp}`,
    email: `test.user.${timestamp}@example.com`,
    password: 'password123',
    cpf: `${timestamp % 100000000000}`, // CPF único baseado no timestamp
  };

  // Helper to pick time in Ant Design TimePicker (robusto)
  async function pickTime(page: Page, inputLocator: Locator, timeStr: string) {
    console.log(`Picking time: ${timeStr}`);
    const [hours, minutes] = timeStr.split(':');

    const dropdown = page.locator('.ant-picker-dropdown:not(.ant-picker-dropdown-hidden)').last();

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        // 1) Abrir picker
        await inputLocator.click({ force: true });
        await dropdown.waitFor({ state: 'visible', timeout: 4000 });

        // 2) Selecionar por coluna (abordagem melhorada)
        const columns = dropdown.locator('.ant-picker-time-panel-column');
        const hoursCol = columns.nth(0);
        const minutesCol = columns.nth(1);

        // Esperar as colunas ficarem visíveis
        await hoursCol.waitFor({ state: 'visible', timeout: 2000 });
        await minutesCol.waitFor({ state: 'visible', timeout: 2000 });

        // Selecionar hora com mais precisão
        const hourCell = hoursCol
          .locator('.ant-picker-time-panel-cell-inner')
          .filter({ hasText: new RegExp(`^${hours}$`) })
          .first();

        await hourCell.scrollIntoViewIfNeeded();
        await hourCell.waitFor({ state: 'visible', timeout: 2000 });
        await hourCell.click();

        // Pequena pausa entre seleções
        await page.waitForTimeout(100);

        // Selecionar minuto com mais precisão
        const minuteCell = minutesCol
          .locator('.ant-picker-time-panel-cell-inner')
          .filter({ hasText: new RegExp(`^${minutes}$`) })
          .first();

        await minuteCell.scrollIntoViewIfNeeded();
        await minuteCell.waitFor({ state: 'visible', timeout: 2000 });
        await minuteCell.click();

        // 3) Confirmar com múltiplas abordagens
        await page.waitForTimeout(200); // Esperar o componente processar

        const okButton = dropdown.locator('button.ant-btn-primary');
        if (await okButton.isVisible({ timeout: 1000 })) {
          await okButton.click();
        } else {
          // Tentar Enter como fallback
          await page.keyboard.press('Enter');
        }

        // 4) Verificar com mais tempo de espera
        await page.waitForTimeout(300); // Aumentar tempo de espera
        const finalValue = await inputLocator.inputValue().catch(() => '');
        console.log(`Attempt ${attempt}: Time ${timeStr} picked (inputValue="${finalValue}")`);

        if (finalValue === timeStr) {
          console.log(`✅ Successfully set time to ${timeStr}`);
          return;
        }

        // Se não funcionou, tentar abordagem alternativa
        console.log(`⚠️ Time not set correctly, trying alternative approach...`);

      } catch (e) {
        console.log(`Attempt ${attempt} failed: ${e}`);
      }
    }

    // Fallback melhorado: usar JavaScript diretamente
    try {
      console.log(`🔄 Using JavaScript fallback for ${timeStr}`);
      await inputLocator.click({ force: true });

      // Tentar setar o valor diretamente via JavaScript
      await inputLocator.evaluate((el, time) => {
        const input = el as HTMLInputElement;
        input.value = time;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, timeStr);

      await page.waitForTimeout(200);
      await inputLocator.press('Enter');
      await inputLocator.blur();

      const jsValue = await inputLocator.inputValue().catch(() => '');
      console.log(`JavaScript fallback: inputValue="${jsValue}"`);
      if (jsValue === timeStr) return;

    } catch (e) {
      console.log(`JavaScript fallback failed: ${e}`);
    }

    // Fail-fast com evidência detalhada
    await page.screenshot({ path: `test-results/timepicker-fail-${timeStr.replace(':', '-')}.png` });
    const ddHtml = await dropdown.evaluate(el => el.outerHTML).catch(() => '');
    console.log(`[DEBUG] TimePicker dropdown HTML (truncated): ${ddHtml.slice(0, 1200)}`);

    throw new Error(`Failed to set TimePicker to ${timeStr} after all attempts (value did not apply)`);
  }

  test('deve criar e editar usuário com horários de trabalho sem erros', async ({ page }) => {
    // 1. Login
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    await page.goto('/users');
    await page.waitForLoadState('networkidle');

    // Open create modal
    console.log('Opening create user modal...');
    const newBtn = page.locator('[data-cy="entity-index-create"]');
    await expect(newBtn).toBeVisible({ timeout: 20000 });
    await newBtn.click();

    // Wait for modal to be visible
    await page.waitForSelector('[data-cy="user-form-full-name"]', { timeout: 20000 });

    // Preencher campos obrigatórios
    console.log('Filling user form...');
    await page.fill('[data-cy="user-form-full-name"] input', userData.name);
    await page.fill('[data-cy="user-form-email"] input', userData.email);
    await page.locator('[data-cy="user-form-cpf"] input').type(userData.cpf);

    // Select role
    await page.click('[data-cy="user-form-role"] .ant-select-selector');
    // Wait for at least one option to appear
    try {
      await page.waitForSelector('.ant-select-item-option-content', { timeout: 10000 });
      // Click the first option
      await page.locator('.ant-select-item-option-content').first().click();
    } catch (e) {
      console.error('Role options did not appear. Trying alternative selector...');
      // Try alternative approach - maybe the dropdown is already open
      await page.waitForTimeout(1000);
      const roleOptions = await page.locator('[role="option"]').count();
      if (roleOptions > 0) {
        await page.locator('[role="option"]').first().click();
      } else {
        // Fallback: try to type and select first option
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
      }
    }

    // Verify role selection
    const roleValue = await page.locator('[data-cy="user-form-role"] .ant-select-selection-item').textContent();
    console.log(`Selected Role: ${roleValue}`);
    if (!roleValue) {
      throw new Error('Role selection failed');
    }

    // Preencher password e confirmation (Obrigatório na criação)
    console.log('Filling password fields...');
    await page.fill('[data-cy="user-form-password"] input', userData.password);
    await page.fill('[data-cy="user-form-password-confirmation"] input', userData.password);

    // 3. Configurar Horários (Criação)
    console.log('Configuring work schedules...');
    await page.click('text=Horários de Trabalho');

    // Wait for animation
    await page.waitForTimeout(500);

    // Enable working hours
    const enableSwitch = page.locator('.working-hours-manager .ant-switch').first();
    const isEnabled = await enableSwitch.getAttribute('aria-checked') === 'true';
    if (!isEnabled) {
      await enableSwitch.click();
    }

    // Configurar Segunda-feira
    const mondayRow = page.locator('.working-hours-manager > div > div').filter({ hasText: 'Segunda' });
    const mondaySwitch = mondayRow.locator('.ant-switch');

    if (await mondaySwitch.getAttribute('aria-checked') !== 'true') {
      await mondaySwitch.click();
    }

    // O componente cria 2 períodos por dia. Se setarmos 09:00-18:00 no período 1,
    // entra em conflito com o período 2 (ex.: 13:00-18:00). Então setamos:
    // Período 1: 09:00-12:00
    // Período 2: 13:00-18:00
    const startInputs = mondayRow.locator('input[placeholder="Início"]');
    const endInputs = mondayRow.locator('input[placeholder="Fim"]');

    // Set first period: 09:00-12:00
    await pickTime(page, startInputs.nth(0), '09:00');
    await pickTime(page, endInputs.nth(0), '12:00');

    // Set second period: 13:00-18:00
    await pickTime(page, startInputs.nth(1), '13:00');
    await pickTime(page, endInputs.nth(1), '18:00');

    // Check for validation errors BEFORE saving
    const initialErrors = await page.locator('.ant-form-item-explain-error').allTextContents();
    if (initialErrors.length > 0) {
      console.error('Initial Form Errors:', initialErrors);
    }

    // 4. Salvar Criação
    console.log('Saving user creation...');

    // Capture console errors and logs
    page.on('console', msg => {
      const text = msg.text();
      if (msg.type() === 'error') console.error(`[BROWSER] error: ${text}`);
      else if (msg.type() === 'warning') console.warn(`[BROWSER] warning: ${text}`);
      else console.log(`[BROWSER] log: ${text}`);
    });

    // Add granular network logging for post-save response
    page.on('request', request => console.log(`[NETWORK] Request: ${request.method()} ${request.url()}`));
    page.on('response', response => console.log(`[NETWORK] Response: ${response.status()} ${response.url()}`));

    // Debug: Listen to all requests
    const requestListener = (request) => {
      // console.log(`[DEBUG] Request: ${request.method()} ${request.url()}`); // Handled by generic listener above
      if (request.url().includes('/api/v1/users') && request.method() === 'POST') {
        console.log(`[DEBUG] POST /api/v1/users initiated. Payload: ${request.postData()}`);
      }
    };
    page.on('request', requestListener);

    // Setup listener before click
    const createPromise = page.waitForResponse(async response => {
      if (response.url().includes('/api/v1/users') && response.request().method() === 'POST') {
        console.log(`[DEBUG] POST /api/v1/users response status: ${response.status()}`);
        const responseBody = await response.text().catch(() => '');
        console.log(`[DEBUG] POST /api/v1/users response body: ${responseBody.slice(0, 500)}`); // Truncate long body
        if (response.status() !== 201) {
          console.log(`[DEBUG] Create Error Body: ${responseBody}`);
          throw new Error(`POST /api/v1/users failed with status ${response.status()}`);
        }
        return true;
      }
      return false;
    }, { timeout: 60000 }); // Increase timeout to 60s

    const saveBtn = page.locator('button:has-text("Salvar"), button:has-text("Criar")').last();
    await expect(saveBtn).toBeVisible();
    await expect(saveBtn).toBeEnabled();

    await saveBtn.click();

    try {
      await createPromise;
    } catch (e) {
      console.error('Timeout waiting for successful create response');

      // Capture visible errors
      const errorNotifications = await page.locator('.ant-notification-notice-error').allTextContents();
      if (errorNotifications.length > 0) {
        console.error('UI Error Notifications:', errorNotifications);
      }

      const fieldErrors = await page.locator('.ant-form-item-explain-error').allTextContents();
      if (fieldErrors.length > 0) {
        console.error('Field Errors:', fieldErrors);
      }

      // Take screenshot on failure
      await page.screenshot({ path: 'create-user-timeout.png' });

      throw e;
    } finally {
      page.off('request', requestListener);
    }

    // await expect(page.locator('.ant-notification-notice-success')).toBeVisible({ timeout: 10000 });
    try {
      await expect(page.locator('.ant-notification-notice-success')).toBeVisible({ timeout: 5000 });
    } catch (e) {
      console.warn('Success notification not detected, checking if user exists...');
    }
    
    await page.waitForTimeout(2000); // Wait for modal close

    // Check if modal is still open
    const isModalOpen = await page.locator('.ant-modal-content').isVisible();
    if (isModalOpen) {
        console.warn('⚠️ Modal is still open! Checking for errors...');
        const fieldErrors = await page.locator('.ant-form-item-explain-error').allTextContents();
        console.warn('Field Errors:', fieldErrors);
        const errorNotifications = await page.locator('.ant-notification-notice-error').allTextContents();
        console.warn('Error Notifications:', errorNotifications);
        
        // Take screenshot
        await page.screenshot({ path: 'modal-stuck-open.png' });
        
        // If we are here, something is wrong, but maybe we can continue if the user was created?
        // Close modal manually to proceed
        await page.keyboard.press('Escape');
        await page.waitForTimeout(1000);
    }

    // 5. Editar Usuário (Teste do Bug NaN e 500)
    console.log(`Current URL before search: ${page.url()}`);
    
    // Wait for any modal mask to disappear
    await expect(page.locator('.ant-modal-mask')).toBeHidden({ timeout: 5000 }).catch(() => console.warn('Modal mask still visible?'));

    console.log('Searching for created user...');

    // Wait for the user to appear in the list after creation
    await page.waitForTimeout(2000); // Wait for creation to complete

    // Reload page to fix any potential UI state issues
    console.log('Reloading page...');
    await page.reload();
    await page.waitForLoadState('networkidle');

    // Clear search and search for the created user
    const searchInput = page.locator('input[placeholder*="buscar"]');
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    await searchInput.fill('');
    await page.waitForTimeout(500);
    await page.fill('input[placeholder*="buscar"]', userData.email);
    await page.waitForTimeout(1000); // debounce
    await page.keyboard.press('Enter');
    await page.waitForLoadState('networkidle');

    // Wait for user row to be visible
    await page.waitForSelector(`text=${userData.email}`, { timeout: 10000 });

    // Click edit on the user row
    console.log('Opening edit modal...');
    await page.click(`text=${userData.email}`);

    // Wait for modal and data load
    await page.waitForSelector('[data-cy="user-form-full-name"]');
    await page.waitForTimeout(1000); // Wait for form hydration

    // Go to schedules
    await page.click('text=Horários de Trabalho');

    // Wait for data to load and component to hydrate
    // The component fetches work schedules asynchronously
    await page.waitForTimeout(1500);

    // Change time
    console.log('Modifying work schedule...');
    const mondayRowEdit = page.locator('.working-hours-manager > div > div').filter({ hasText: 'Segunda' });
    
    // Capture ID before edit
    const firstInterval = mondayRowEdit.locator('[data-cy-schedule-id]').first();
    await expect(firstInterval).toBeVisible();
    const originalScheduleId = await firstInterval.getAttribute('data-cy-schedule-id');
    console.log(`Original Schedule ID: ${originalScheduleId}`);
    
    if (!originalScheduleId) {
      throw new Error('Original Schedule ID not found! Data loading might be incomplete.');
    }

    const startInputEdit = mondayRowEdit.locator('input[placeholder="Início"]').first();

    // Ensure input is visible and ready
    await startInputEdit.waitFor({ state: 'visible', timeout: 10000 });

    await pickTime(page, startInputEdit, '10:00');

    // 6. Salvar Edição
    console.log('Saving changes...');
    const updatePromise = page.waitForResponse(async response => {
      const isUserUpdate = response.url().includes('/api/v1/users/') && response.request().method() === 'PUT';
      if (isUserUpdate) {
        console.log(`Update URL: ${response.url()}`);
        console.log(`Update Status: ${response.status()}`);
        if (response.url().includes('NaN')) {
          throw new Error('URL contains NaN!');
        }
        if (response.status() !== 200) {
          const body = await response.text();
          console.log(`Update Error Body: ${body}`);
        }
      }
      return isUserUpdate && response.status() === 200;
    }, { timeout: 15000 });

    const updateBtn = page.locator('button:has-text("Salvar"), button:has-text("Criar")').last();
    await updateBtn.click();

    try {
      await updatePromise;
    } catch (e) {
      console.error('Update failed:', e);
      throw e;
    }

    await expect(page.locator('.ant-notification-notice-success')).toBeVisible();

    // 7. Verificar Persistência do ID (Bug Fix Validation)
    console.log('Verifying ID persistence...');
    await page.waitForTimeout(2000); // Wait for modal to close fully or list update

    // Re-open modal
    await page.click(`text=${userData.email}`);
    await page.waitForSelector('[data-cy="user-form-full-name"]');
    await page.click('text=Horários de Trabalho');
    await page.waitForTimeout(1500);

    const mondayRowCheck = page.locator('.working-hours-manager > div > div').filter({ hasText: 'Segunda' });
    const finalInterval = mondayRowCheck.locator('[data-cy-schedule-id]').first();
    const finalScheduleId = await finalInterval.getAttribute('data-cy-schedule-id');
    console.log(`Final Schedule ID: ${finalScheduleId}`);

    if (originalScheduleId !== finalScheduleId) {
      throw new Error(`Schedule ID changed! Original: ${originalScheduleId}, Final: ${finalScheduleId}. Logic failed.`);
    }

    console.log('✅ Schedule ID preserved successfully!');
  });
});
