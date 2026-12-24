import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #2057 — WCAG 2.2.1 : le compte à rebours s'arrête au survol et au focus,
 * reprend le temps restant, et une fermeture au clavier rend le focus à un
 * endroit utile.
 */
const DURATION = 1500
const open = (page: Page, duration = DURATION) => openBench(page, instance('test:SnackbarHold', { duration }))

const single = (page: Page) => page.locator('.origam-snackbar .origam-snackbar-item')
const stacked = (page: Page) => page.locator('#origam-snackbar-group-hold .origam-snackbar-item')

/** Tab jusqu'à ce que `selector` porte le focus : de vraies touches, pas de `.focus()`. */
async function tabTo (page: Page, selector: string) {
    for (let i = 0; i < 15; i++) {
        await page.keyboard.press('Tab')
        if (await page.evaluate(s => !!document.activeElement?.closest(s), selector)) return
    }
    throw new Error(`Tab n'atteint pas ${selector}`)
}

async function openWithKeyboard (page: Page, trigger: string) {
    await tabTo(page, `[data-cy="${trigger}"]`)
    await page.keyboard.press('Enter')
}

test.describe('OrigamSnackbar — #2057', () => {
    test('le focus sur l\'action arrête la fermeture, qui reprend le temps restant', async ({ page }) => {
        await open(page)
        await openWithKeyboard(page, 'hold-single')
        await expect(single(page)).toBeVisible()
        await page.waitForTimeout(700)
        await tabTo(page, '[data-cy="hold-undo"]')
        await page.waitForTimeout(DURATION + 500)
        await expect(single(page)).toBeVisible()

        const left = Date.now()
        await page.keyboard.press('Shift+Tab')
        await expect(single(page)).toBeHidden({ timeout: DURATION })
        // il restait ~800 ms : ni fermeture immédiate, ni durée repartie de zéro
        expect(Date.now() - left).toBeGreaterThan(300)
        expect(Date.now() - left).toBeLessThan(DURATION)
    })

    test('le survol reprend le temps restant', async ({ page }) => {
        await open(page)
        await page.locator('[data-cy="hold-single"]').click()
        await page.waitForTimeout(700)
        await single(page).hover()
        await page.waitForTimeout(DURATION + 500)
        await expect(single(page)).toBeVisible()
        await page.mouse.move(5, 300)
        await expect(single(page)).toBeHidden({ timeout: DURATION - 200 })
    })

    test('fermé au clavier, le focus revient où il était avant d\'entrer', async ({ page }) => {
        await open(page, -1)
        await openWithKeyboard(page, 'hold-single')
        await tabTo(page, '[data-cy="hold-undo"]')
        await page.keyboard.press('Shift+Tab')
        const before = await page.evaluate(() => document.activeElement?.outerHTML)
        await tabTo(page, '[data-cy="hold-undo"]')
        await page.keyboard.press('Enter')
        await expect(single(page)).toBeHidden()
        expect(await page.evaluate(() => document.activeElement?.outerHTML)).toBe(before)
    })
})

test.describe('OrigamSnackbarGroup — #2057', () => {
    for (const hold of ['survol', 'focus'] as const) {
        test(`le ${hold} arrête tous les comptes à rebours de la pile, puis ils reprennent`, async ({ page }) => {
            await open(page)
            await openWithKeyboard(page, 'hold-group')
            await expect(stacked(page)).toHaveCount(2)
            if (hold === 'survol') await stacked(page).first().hover()
            else await tabTo(page, '.origam-snackbar-item__dismiss')
            await page.waitForTimeout(DURATION + 500)
            await expect(stacked(page)).toHaveCount(2)

            if (hold === 'survol') await page.mouse.move(5, 300)
            else await page.keyboard.press('Shift+Tab')
            await expect(stacked(page)).toHaveCount(0, { timeout: DURATION + 500 })
        })
    }

    test('fermé au clavier : message suivant, puis retour d\'où l\'on venait', async ({ page }) => {
        await open(page, 0)
        await openWithKeyboard(page, 'hold-group')
        await expect(stacked(page)).toHaveCount(2)
        await tabTo(page, '.origam-snackbar-item__dismiss')
        const second = await stacked(page).nth(1).getAttribute('data-cy')
        await page.keyboard.press('Enter')
        await expect(page.locator(`[data-cy="${second}-dismiss"]`)).toBeFocused()
        await expect(stacked(page)).toHaveCount(1)

        await page.keyboard.press('Enter')
        await expect(stacked(page)).toHaveCount(0)
        expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true)
    })
})
