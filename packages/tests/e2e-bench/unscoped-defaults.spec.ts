import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #2017 — a component's DEFAULT rules compile to the bare class (0,1,0).
 *
 * In Nuxt `lite` the DS component CSS arrives AFTER the app's, the order this
 * spec reproduces: the app rule is inserted at the very START of `<head>`.
 * `.origam-sheet.app-tile` (0,2,0) used to tie with the scoped
 * `.origam-sheet[data-v-…]` and lose by source order (red on the parent commit).
 * Modifier rules (`--x`) keep the scoped weight, so they still beat utilities.
 */

async function prependAppRule (page: Page, css: string): Promise<void> {
    await page.evaluate((text) => {
        const style = document.createElement('style')
        style.textContent = text
        document.head.prepend(style)
    }, css)
}

test.describe('#2017 — unscoped component defaults', () => {
    test('an app rule of equal specificity loaded BEFORE the DS still wins', async ({ page }) => {
        await openBench(page, instance('OrigamSheet', { class: 'app-tile' }, { id: 'sheet' }))
        const sheet = page.locator('.origam-sheet.app-tile')
        await expect(sheet).toBeVisible()

        await prependAppRule(page, '.origam-sheet.app-tile { display: flex; position: sticky; }')

        await expect(sheet).toHaveCSS('display', 'flex')
        await expect(sheet).toHaveCSS('position', 'sticky')
    })

    test('the default rule is served unscoped, a modifier rule stays scoped', async ({ page }) => {
        await openBench(page, instance('OrigamSheet', {}, { id: 'sheet' }))
        await expect(page.locator('.origam-sheet')).toBeVisible()

        const selectors = await page.evaluate(() => {
            const out: string[] = []
            const walk = (rules: CSSRuleList): void => {
                for (const rule of rules) {
                    if (rule instanceof CSSStyleRule && rule.selectorText.startsWith('.origam-sheet')) out.push(rule.selectorText)
                    if (rule instanceof CSSGroupingRule) walk(rule.cssRules)
                }
            }
            for (const sheet of document.styleSheets) walk(sheet.cssRules)
            return out
        })
        expect(selectors).toContain('.origam-sheet')
        expect(selectors.some(s => /^\.origam-sheet--[a-z-]+\[data-v-/.test(s))).toBe(true)
    })
})
