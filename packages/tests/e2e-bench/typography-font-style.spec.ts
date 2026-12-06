import { expect, test } from '@playwright/test'
import { openBench, setProps } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/typography-font-style.spec.ts` (Histoire, #1727 L6). Each Variant is a scene; the Histoire `Hst*` control the spec drove becomes `setProps` on the mounted instance (no remount).
 */

/**
 * #1119 — `fontStyle` (passthrough prop of `ITypographyProps`) must PAINT on
 * Title, TextMask and Blockquote: each SCSS reads `--origam-{prefix}---font-style`.
 * Measured in a real browser — jsdom cannot resolve `var()`. Driven through the
 * `Design` Variant's own `Font Style` control.
 */

const scene = loadScenes('typography-font-style')

const CASES = [
    { name: 'OrigamTitle', sel: '.origam-title' },
    { name: 'OrigamTextMask', sel: '.origam-text-mask' },
    { name: 'OrigamBlockquote', sel: '.origam-blockquote' }
]

for (const c of CASES) {
    test(`${c.name} fontStyle changes the computed font-style (#1119)`, async ({ page }) => {
        await openBench(page, scene(`${c.name}::Design`))

        const el = page.locator(c.sel).first()
        await expect(el).toBeVisible({ timeout: 8000 })
        const read = () => el.evaluate((n) => getComputedStyle(n).fontStyle)

        expect(await read()).toBe('normal')

        await setProps(page, c.name, { fontStyle: 'italic' })
        await page.waitForTimeout(500)
        expect(await read()).toBe('italic')

        await setProps(page, c.name, { fontStyle: 'normal' })
        await page.waitForTimeout(500)
        expect(await read()).toBe('normal')
    })
}
