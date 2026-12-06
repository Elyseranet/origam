import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1101 — `textTransform` (Commons passthrough prop of `ITypographyProps`)
 * must PAINT on `OrigamTextMask`: the SCSS reads `--origam-text-mask---text-transform`.
 * Declared-but-unread was the state before this lot (`useTypography` emitted the
 * variable, nothing consumed it). Measured in a real browser — jsdom cannot
 * resolve `var()`. Driven through the `Design` Variant's control (`setProps` on the mounted instance). Migre de Histoire vers le banc (#1727).
 */

// Histoire's `Design` Variant: a padded surface `div` around the mask; the `Text Transform` control is `setProps`.
const SCENE = instance('html:div', { style: 'padding: 32px; background: var(--origam-color__surface---default);' }, {
    id: 'shell',
    children: { default: [instance('OrigamTextMask', { text: 'ORIGAM', background: 'primary', fontWeight: 'black', lineHeight: 'tight', align: 'left' }, { id: 'mask' })] }
})

const sandboxOf = (page: Page): Page => page

const openDesign = async (page: Page) => { await openBench(page, SCENE) }

const readTransform = (page: Page) => sandboxOf(page).locator('.origam-text-mask').first().evaluate((el) => ({
    own: getComputedStyle(el).textTransform,
    parent: getComputedStyle(el.parentElement!).textTransform
}))

test.describe('OrigamTextMask textTransform (#1101)', () => {
    test('default: inherits the context (no override emitted)', async ({ page }) => {
        await openDesign(page)
        await expect(sandboxOf(page).locator('.origam-text-mask').first()).toBeVisible({ timeout: 8000 })

        const m = await readTransform(page)

        expect(m.own).toBe(m.parent)
        expect(m.own).toBe('none')
    })

    test('textTransform changes the computed text-transform', async ({ page }) => {
        await openDesign(page)

        await setProps(page, 'mask', { textTransform: 'uppercase' })
        await page.waitForTimeout(500)
        expect((await readTransform(page)).own).toBe('uppercase')

        await setProps(page, 'mask', { textTransform: 'capitalize' })
        await page.waitForTimeout(500)
        expect((await readTransform(page)).own).toBe('capitalize')
    })
})
