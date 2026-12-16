import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1962 — an explicit `color` on OrigamTitle locks it against `v-contrast`
 * (same rule as OrigamBtn); without `color`, v-contrast still corrects.
 */
const BG = '#000000'
const LOW = '#111111'

test.describe('OrigamTitle — colour lock (#1962)', () => {
    test.setTimeout(45000)

    test('explicit color: data-origam-color-locked set, colour kept', async ({ page }) => {
        await openBench(page, instance('OrigamTitle', { text: 'T', bgColor: BG, color: LOW }), true)
        const title = page.locator('.origam-title').first()
        await expect(title).toHaveAttribute('data-origam-color-locked', 'true')
        await page.waitForTimeout(800)
        await expect(title).toHaveCSS('color', 'rgb(17, 17, 17)')
        expect(await title.getAttribute('data-origam-contrast-fixed')).toBeNull()
    })

    test('control: no color, v-contrast still adjusts the unreadable colour', async ({ page }) => {
        await openBench(page, instance('OrigamTitle', { text: 'T', bgColor: BG, style: 'color: #111111' }), true)
        const title = page.locator('.origam-title').first()
        expect(await title.getAttribute('data-origam-color-locked')).toBeNull()
        await expect(title).toHaveAttribute('data-origam-contrast-fixed', 'true')
        await expect(title).toHaveCSS('color', 'rgb(255, 255, 255)')
    })
})
