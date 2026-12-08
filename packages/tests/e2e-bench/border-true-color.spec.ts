import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1847 — `border: true` must not emit an inline `border-color`. The inline
 * `currentColor` (introduced with the width in #1653) outranks every
 * component colour token, so the token is the verdict: a distinctive value is
 * set on the root and the computed border colour must follow it.
 * jsdom cannot resolve var(), hence the real browser.
 */
const TOKEN = 'rgb(1, 2, 3)'

const CASES: Array<[string, string, string]> = [
    ['OrigamCard', '.origam-card', '--origam-card---border-color'],
    ['OrigamBtn', '.origam-btn', '--origam-btn---border-color']
]

for (const [component, selector, token] of CASES) {
    test(`${component}: border true keeps the component border colour token`, async ({ page }) => {
        await openBench(page, instance(component, { border: true, text: 'x' }, { id: 'c' }))
        const el = page.locator(selector).first()
        await expect(el).toBeVisible()
        await page.evaluate(([t, v]) => document.documentElement.style.setProperty(t, v), [token, TOKEN])
        await expect.poll(() => el.evaluate((n) => getComputedStyle(n).borderTopColor)).toBe(TOKEN)
        // the thin width #1653 added must survive
        expect(await el.evaluate((n) => parseFloat(getComputedStyle(n).borderTopWidth))).toBe(1)
    })
}
