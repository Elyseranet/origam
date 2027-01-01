import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { btn } from './_support/btn-scenes'

/** #2093 — the current item of a bottom nav is announced, not only coloured. */
const current = (page: Page) =>
    page.locator('.origam-btn').evaluateAll(els => els.map(el => el.getAttribute('aria-current')))

test.describe('#2093 — OrigamBottomNav announces its current item', () => {
    test('by mouse and by keyboard, only one item, with no axe violation', async ({ page }) => {
        await openBench(page, instance('OrigamBottomNav', {}, {
            id: 'nav',
            children: { default: [btn({ value: 'a', text: 'One' }, { id: 'a' }), btn({ value: 'b', text: 'Two' }, { id: 'b' }), btn({ text: 'Link', href: '#x', active: true }, { id: 'c' })] }
        }))
        await expect(page.locator('.origam-btn')).toHaveCount(3)
        expect(await current(page)).toEqual([null, null, null])

        await page.getByRole('button', { name: 'One' }).click()
        await expect.poll(() => current(page)).toEqual(['page', null, null])

        await page.keyboard.press('Tab')
        await page.keyboard.press('Enter')
        await expect.poll(() => current(page)).toEqual([null, 'page', null])

        const results = await new AxeBuilder({ page }).include('.origam-bottom-nav').analyze()
        expect(results.violations.map(v => v.id)).toEqual([])
    })
})
