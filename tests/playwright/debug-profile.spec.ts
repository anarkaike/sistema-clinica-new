import { test, expect } from '@playwright/test'

// Depender do setup de autenticação para garantir cookies válidos
test.describe('Profile - Grupos de Botões Segmentados', () => {
    test.use({ storageState: 'tests/playwright/.auth/user.json' })

    test('verificar grupos de botões', async ({ page }) => {
        // Capturar erros do console
        const consoleErrors: string[] = []
        const consoleWarnings: string[] = []

        page.on('console', msg => {
            if (msg.type() === 'error') {
                consoleErrors.push(msg.text())
            }
            if (msg.type() === 'warning') {
                consoleWarnings.push(msg.text())
            }
        })

        page.on('pageerror', error => {
            consoleErrors.push(`Page Error: ${error.message}`)
        })

        // Navegar para a página de profile
        await page.goto('http://localhost:8000/profile', { waitUntil: 'domcontentloaded', timeout: 30000 })

        // Aguardar a página carregar completamente
        await page.waitForLoadState('networkidle', { timeout: 30000 })

        // Verificar se os grupos de botões existem
        const densityButtons = page.locator('.density-segmented__button')
        const segmentedButtons = page.locator('.segmented-button')
        const globalButtons = page.locator('.segmented-button-group .ant-btn')

        console.log('🔍 Verificando elementos...')
        console.log('Density buttons count:', await densityButtons.count())
        console.log('Segmented buttons count:', await segmentedButtons.count())
        console.log('GlobalButtons count:', await globalButtons.count())

        // Verificar labels dos campos de teste
        const testLabel1 = page.locator('text=Teste: Segmented Single Selection')
        const testLabel2 = page.locator('text=Teste: Segmented Multiple Selection')

        console.log('Test label 1 visible:', await testLabel1.isVisible().catch(() => false))
        console.log('Test label 2 visible:', await testLabel2.isVisible().catch(() => false))

        // Tirar screenshot
        await page.screenshot({ path: 'tests/playwright/.artifacts/debug-profile.png', fullPage: true })

        // Mostrar erros
        console.log('\n❌ ERROS DO CONSOLE:', consoleErrors.length)
        consoleErrors.forEach(err => console.log('  -', err))

        console.log('\n⚠️ WARNINGS (primeiros 10):', consoleWarnings.length)
        consoleWarnings.slice(0, 10).forEach(warn => console.log('  -', warn))

        // Verificar se os botões estão funcionando
        if (await globalButtons.count() > 0) {
            console.log('\n✅ GlobalButtons encontrados! Testando clique...')
            await globalButtons.first().click()
            await page.waitForTimeout(500)
            console.log('✅ Clique funcionou!')
        }
    })
})
