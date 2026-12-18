import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #2017 — the DS styles live in the `origam` cascade layer.
 *
 * An app rule outside any layer must beat a DS component rule of the SAME
 * specificity whatever the injection order. In Nuxt `lite` the DS component CSS
 * arrives AFTER the app's, which is the order this spec reproduces: the app
 * rule is inserted at the very START of `<head>`, before every DS sheet.
 *
 * `.origam-sheet.app-tile` is (0,2,0), exactly like the scoped
 * `.origam-sheet[data-v-…]` it competes with. Without the layer the later DS
 * rule wins by source order (red on the parent commit).
 */

const APP_STYLE_ID = 'app-override-2017'

async function prependAppRule (page: Page, css: string): Promise<void> {
    await page.evaluate(([id, text]) => {
        const style = document.createElement('style')
        style.id = id
        style.textContent = text
        document.head.prepend(style)
    }, [APP_STYLE_ID, css] as const)
}

test.describe('#2017 — DS CSS in the `origam` cascade layer', () => {
    test('an app rule of equal specificity loaded BEFORE the DS still wins', async ({ page }) => {
        await openBench(page, instance('OrigamSheet', { class: 'app-tile' }, { id: 'sheet' }))
        const sheet = page.locator('.origam-sheet.app-tile')
        await expect(sheet).toBeVisible()

        await prependAppRule(page, '.origam-sheet.app-tile { display: flex; position: sticky; }')

        await expect(sheet).toHaveCSS('display', 'flex')
        await expect(sheet).toHaveCSS('position', 'sticky')
    })

    test('the component rules are served inside the `origam` layer', async ({ page }) => {
        await openBench(page, instance('OrigamSheet', {}, { id: 'sheet' }))
        await expect(page.locator('.origam-sheet')).toBeVisible()

        const found = await page.evaluate(() => {
            const inLayer = (rules: CSSRuleList, layered: boolean): boolean => [...rules].some((rule) => {
                if (rule instanceof CSSLayerBlockRule) return inLayer(rule.cssRules, rule.name === 'origam')
                if (rule instanceof CSSGroupingRule) return inLayer(rule.cssRules, layered)
                return layered && rule instanceof CSSStyleRule && rule.selectorText.startsWith('.origam-sheet[data-v-')
            })
            return [...document.styleSheets].some((sheet) => inLayer(sheet.cssRules, false))
        })
        expect(found).toBe(true)
    })
})
