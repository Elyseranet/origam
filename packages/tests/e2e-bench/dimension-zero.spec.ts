import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1990 — `useDimension` dropped a dimension of 0 (falsy guard). A 0 must reach
 * the element: `min-width: 0` removes the size token's minimum.
 */
test.describe('useDimension — zero is a value (#1990)', () => {
    test('OrigamBtn: min-width 0 beats the size token minimum', async ({ page }) => {
        await openBench(page, [
            instance('OrigamBtn', { text: 'A', variant: 'plain' }, { id: 'default' }),
            instance('OrigamBtn', { text: 'A', variant: 'plain', minWidth: 0 }, { id: 'zero' })
        ])
        const btns = page.locator('.origam-btn')
        await expect(btns).toHaveCount(2)
        const min = (i: number) => btns.nth(i).evaluate((el) => getComputedStyle(el).minWidth)
        expect(await min(0)).not.toBe('0px')
        expect(await min(1)).toBe('0px')
    })

    test('OrigamCard: width 0 is emitted, width unset is not', async ({ page }) => {
        await openBench(page, [
            instance('OrigamCard', { text: 'x' }, { id: 'unset' }),
            instance('OrigamCard', { text: 'x', width: 0 }, { id: 'zero' })
        ])
        const cards = page.locator('.origam-card')
        await expect(cards).toHaveCount(2)
        expect(await cards.nth(0).evaluate((el) => (el as HTMLElement).style.width)).toBe('')
        expect(await cards.nth(1).evaluate((el) => (el as HTMLElement).style.width)).toBe('0px')
    })
})
