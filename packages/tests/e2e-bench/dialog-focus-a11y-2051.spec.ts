import { expect, test, type Page } from '@playwright/test'
import { openFixture } from './_support/fixture'

/** #2051 — the dialog takes the focus, keeps it, and gives it back. */
const inDialog = (page: Page) => page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))

const openByKeyboard = async (page: Page, scenario: string) => {
    await openFixture(page, 'A11yDialogFocus', { scenario })
    await page.locator('[data-cy="trigger"]').focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('[role="dialog"]')).toBeVisible()
}

test.describe('OrigamDialog — focus (#2051)', () => {
    for (const scenario of ['default', 'empty', 'model']) {
        test(`${scenario} : le focus entre, boucle dans les deux sens et revient au declencheur`, async ({ page }) => {
            await openByKeyboard(page, scenario)
            await expect.poll(() => inDialog(page)).toBe(true)
            for (const key of ['Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab']) {
                await page.keyboard.press(key)
                expect(await inDialog(page), key).toBe(true)
            }
            await page.keyboard.press('Escape')
            await expect(page.locator('[role="dialog"]')).toBeHidden()
            await expect(page.locator('[data-cy="trigger"]')).toBeFocused()
        })
    }

    test('Shift+Tab juste apres l\'ouverture reste dans le dialog', async ({ page }) => {
        await openByKeyboard(page, 'default')
        await expect.poll(() => inDialog(page)).toBe(true)
        await page.keyboard.press('Shift+Tab')
        expect(await inDialog(page)).toBe(true)
    })

    test('contenu (contained) : ni prise de focus au chargement ni piege (#1698)', async ({ page }) => {
        await openFixture(page, 'A11yDialogFocus', { scenario: 'contained' })
        await expect(page.locator('[role="dialog"]')).toBeVisible()
        await page.waitForTimeout(500)
        expect(await inDialog(page)).toBe(false)

        await page.locator('[data-cy="before"]').focus()
        await expect(page.locator('[data-cy="before"]')).toBeFocused()
        await page.locator('[data-cy="in1"]').focus()
        await page.keyboard.press('Tab')
        await page.keyboard.press('Tab')
        expect(await inDialog(page)).toBe(false)
    })
})
