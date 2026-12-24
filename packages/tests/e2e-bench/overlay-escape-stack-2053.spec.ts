import { expect, test, type Page } from '@playwright/test'
import { openFixture } from './_support/fixture'

/** #2053 — Escape closes the top element only, and the top element keeps the focus. */
const dialog = (page: Page) => page.getByRole('dialog', { name: 'Stack dialog' })

const openDialog = async (page: Page) => {
    await openFixture(page, 'A11yEscapeStack')
    await page.locator('[data-cy="trigger"]').focus()
    await page.keyboard.press('Enter')
    await expect(dialog(page)).toBeVisible()
    await page.waitForTimeout(400)
}

test.describe('Echap et pile d\'overlays (#2053)', () => {
    for (const how of ['focus', 'survol']) {
        test(`tooltip (${how}) dans un Dialog : Echap ferme le tooltip puis le Dialog`, async ({ page }) => {
            await openDialog(page)
            const trigger = page.locator('[data-cy="tip-trigger"]')
            if (how === 'survol') await trigger.hover()
            else {
                for (let i = 0; i < 6 && !await trigger.evaluate(el => el === document.activeElement); i++) await page.keyboard.press('Tab')
                await expect(trigger).toBeFocused()
            }
            const tip = page.getByText('tip in dialog', { exact: true })
            await expect(tip).toBeVisible()
            await page.keyboard.press('Escape')
            await expect(tip).toBeHidden()
            await page.waitForTimeout(400)
            await expect(dialog(page)).toBeVisible()
            await page.keyboard.press('Escape')
            await expect(dialog(page)).toBeHidden()
        })
    }

    test('palette ouverte depuis un Dialog : on y tape, Tab y reste, Echap ne ferme qu\'elle', async ({ page }) => {
        await openDialog(page)
        await page.locator('[data-cy="palette-trigger"]').focus()
        await page.keyboard.press('Enter')
        const input = page.getByRole('combobox')
        await expect(input).toBeFocused()
        await page.keyboard.type('bet')
        await expect(input).toHaveValue('bet')
        await page.keyboard.press('Tab')
        await expect(input).toBeFocused()
        // the palette is painted over the dialog
        const box = (await input.boundingBox())!
        expect(await page.evaluate(([x, y]) => !!document.elementFromPoint(x, y)?.closest('.origam-command-palette'), [box.x + 10, box.y + box.height / 2])).toBe(true)
        await page.keyboard.press('Escape')
        await expect(input).toBeHidden()
        await page.waitForTimeout(400)
        await expect(dialog(page)).toBeVisible()
        await expect(page.locator('[data-cy="palette-trigger"]')).toBeFocused()
        await page.keyboard.press('Escape')
        await expect(dialog(page)).toBeHidden()
    })
})
