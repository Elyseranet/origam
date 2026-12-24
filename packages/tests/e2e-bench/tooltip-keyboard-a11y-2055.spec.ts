import { expect, test, type Page } from '@playwright/test'
import { openFixture } from './_support/fixture'

/** #2055 — WCAG 1.4.13: shown on keyboard focus, dismissible with Escape, hoverable. */
const tip = (page: Page) => page.getByText('A longer helpful tooltip text', { exact: true })

test.describe('OrigamTooltip — clavier et pointeur (#2055)', () => {
    test('focus clavier : affiche, Echap ferme, Tab cache', async ({ page }) => {
        await openFixture(page, 'A11yTooltip')
        await page.keyboard.press('Tab')
        await expect(page.locator('[data-cy="trigger"]')).toBeFocused()
        await expect(tip(page)).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(tip(page)).toBeHidden()
        await expect(page.locator('[data-cy="trigger"]')).toBeFocused()
        await page.keyboard.press('Shift+Tab')
        await page.keyboard.press('Tab')
        await expect(tip(page)).toBeVisible()
        await page.keyboard.press('Shift+Tab')
        await expect(tip(page)).toBeHidden()
    })

    test('survol : Echap ferme', async ({ page }) => {
        await openFixture(page, 'A11yTooltip')
        await page.locator('[data-cy="trigger"]').hover()
        await expect(tip(page)).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(tip(page)).toBeHidden()
    })

    test('le pointeur peut aller sur le contenu et y rester', async ({ page }) => {
        await openFixture(page, 'A11yTooltip')
        const trigger = page.locator('[data-cy="trigger"]')
        await trigger.hover()
        await expect(tip(page)).toBeVisible()
        await page.waitForTimeout(300)
        const from = (await trigger.boundingBox())!
        const to = (await tip(page).boundingBox())!
        await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
        await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 })
        await page.waitForTimeout(700)
        await expect(tip(page)).toBeVisible()
        await page.mouse.move(2, 2)
        await expect(tip(page)).toBeHidden()
    })

    test('openOnFocus: false reste respecte', async ({ page }) => {
        await openFixture(page, 'A11yTooltip', { scenario: 'no-focus' })
        await page.keyboard.press('Tab')
        await expect(page.locator('[data-cy="trigger"]')).toBeFocused()
        await page.waitForTimeout(600)
        await expect(tip(page)).toBeHidden()
    })
})
