import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * SPEC — `OrigamList` `limit` + `v-model:expanded` + `#show-all`, and `columns` (#1171, #1170)
 *
 * Browser verdict: jsdom resolves neither scoped CSS nor `var()`, so the computed
 * `display` / `opacity` / grid tracks are asserted here only.
 */

const ITEMS = Array.from({ length: 8 }, (_, i) => ({ title: `Row ${ i + 1 }`, value: i + 1 }))
const rows = (page: import('@playwright/test').Page) => page.locator('.origam-list-children__item')
const display = (page: import('@playwright/test').Page, index: number) => rows(page).nth(index).evaluate(el => getComputedStyle(el).display)

test.describe('OrigamList limit', () => {
    test('rows beyond limit are display:none, still in the DOM; toggle expands them', async ({ page }) => {
        await openBench(page, instance('OrigamList', { items: ITEMS, limit: 3, id: 'lst' }), true)
        await expect(rows(page)).toHaveCount(8)
        for (let i = 0; i < 8; i++) expect(await display(page, i)).toBe(i < 3 ? 'block' : 'none')

        const toggle = page.locator('[data-cy="origam-list-toggle"]')
        await expect(toggle).toHaveAttribute('aria-expanded', 'false')
        await expect(toggle).toHaveAttribute('aria-controls', 'lst')
        await expect(toggle).toHaveText('Show all 8')

        await toggle.focus()
        await page.keyboard.press('Enter')
        await expect(toggle).toHaveAttribute('aria-expanded', 'true')
        await expect(toggle).toHaveText('Show fewer')
        await expect(toggle).toBeFocused()
        for (let i = 0; i < 8; i++) expect(await display(page, i)).toBe('block')

        await page.keyboard.press('Enter')
        await expect(toggle).toBeFocused()
        expect(await display(page, 7)).toBe('none')
    })

    test('a revealed row fades in (CSS transition), and snaps under prefers-reduced-motion', async ({ page }) => {
        await openBench(page, instance('OrigamList', { items: ITEMS, limit: 3 }), true)
        const row = rows(page).nth(5)
        expect(await row.evaluate(el => getComputedStyle(el).transitionDuration)).not.toBe('0s')
        // one evaluate: click, then sample the row on the next frames — it must start transparent (@starting-style) and end opaque
        const seen = await page.evaluate(async () => {
            const target = document.querySelectorAll('.origam-list-children__item')[5]
            ;(document.querySelector('[data-cy="origam-list-toggle"]') as HTMLElement).click()
            const samples: number[] = []
            for (let i = 0; i < 6; i++) {
                await new Promise(requestAnimationFrame)
                samples.push(Number(getComputedStyle(target).opacity))
            }
            return samples
        })
        expect(Math.min(...seen)).toBeLessThan(1)
        await expect.poll(() => row.evaluate(el => getComputedStyle(el).opacity), { timeout: 3000 }).toBe('1')

        await page.emulateMedia({ reducedMotion: 'reduce' })
        expect(await row.evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s')
    })

    test('the frame is absent without limit', async ({ page }) => {
        await openBench(page, instance('OrigamList', { items: ITEMS }), true)
        await expect(page.locator('.origam-list-frame')).toHaveCount(0)
        await expect(page.locator('[data-cy="origam-list-toggle"]')).toHaveCount(0)
    })

    test('#show-all slot: scope drives a custom toggle through v-model:expanded', async ({ page }) => {
        await openBench(page, instance('test:ListShowAll'), true)
        const toggle = page.locator('[data-cy="custom-toggle"]')
        await expect(toggle).toHaveText('3 more of 5')
        await expect(toggle).toHaveAttribute('aria-controls', 'show-all-list')
        await toggle.click()
        await expect(toggle).toHaveText('less')
        await expect(toggle).toHaveAttribute('aria-expanded', 'true')
        expect(await display(page, 4)).toBe('block')
    })
})

test.describe('OrigamList columns', () => {
    test('rows are laid out in the requested number of columns', async ({ page }) => {
        await openBench(page, instance('OrigamList', { items: ITEMS, columns: 4, gap: 'xs', padding: 0 }), true)
        expect(await page.locator('.origam-list').evaluate(el => getComputedStyle(el).display)).toBe('grid')
        const xs = await rows(page).evaluateAll(els => els.map(el => Math.round(el.getBoundingClientRect().x)))
        expect(new Set(xs).size).toBe(4)
        const ys = await rows(page).evaluateAll(els => els.map(el => Math.round(el.getBoundingClientRect().y)))
        expect(new Set(ys).size).toBe(2)
    })

    test('no columns → the list stays a block', async ({ page }) => {
        await openBench(page, instance('OrigamList', { items: ITEMS }), true)
        expect(await page.locator('.origam-list').evaluate(el => getComputedStyle(el).display)).toBe('block')
    })
})
