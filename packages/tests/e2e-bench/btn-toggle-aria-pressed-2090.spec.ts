import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { btn } from './_support/btn-scenes'

/** #2090 — the selected button of a toggle is announced, not only coloured. */
const pressed = (page: Page) =>
    page.locator('.origam-btn').evaluateAll(els => els.map(el => el.getAttribute('aria-pressed')))

test.describe('#2090 — OrigamBtnToggle announces its selection', () => {
    test('by mouse and by keyboard, with no axe violation', async ({ page }) => {
        await openBench(page, instance('test:BtnToggleFunctional', { 'aria-label': 'Choice' }, { id: 'functional' }))
        const one = page.getByRole('button', { name: 'One' })
        const two = page.getByRole('button', { name: 'Two' })
        const three = page.getByRole('button', { name: 'Three' })
        await expect(page.getByRole('button', { name: 'One', pressed: true })).toBeVisible()
        expect(await pressed(page)).toEqual(['true', 'false', 'false'])

        await two.click()
        await expect(two).toHaveAttribute('aria-pressed', 'true')
        await expect(one).toHaveAttribute('aria-pressed', 'false')

        await page.keyboard.press('Tab')
        await expect(three).toBeFocused()
        await page.keyboard.press('Enter')
        await expect(three).toHaveAttribute('aria-pressed', 'true')
        await expect(two).toHaveAttribute('aria-pressed', 'false')
        await page.keyboard.press('Space')
        await expect(three).toHaveAttribute('aria-pressed', 'false')

        const results = await new AxeBuilder({ page }).include('.origam-btn-toggle').analyze()
        expect(results.violations.map(v => v.id)).toEqual([])
    })

    test('a link in a toggle and the buttons of a bottom nav stay silent', async ({ page }) => {
        await openBench(page, instance('OrigamBtnToggle', { modelValue: 1 }, {
            id: 'toggle',
            children: { default: [btn({ value: 1, text: 'Link', href: '#x' }, { id: 'l' }), btn({ value: 2, text: 'Button' }, { id: 'b' })] }
        }))
        await expect(page.locator('.origam-btn')).toHaveCount(2)
        expect(await pressed(page)).toEqual([null, 'false'])

        await openBench(page, instance('test:BottomNavFunctional', {}, { id: 'nav' }))
        await expect(page.locator('.origam-btn')).toHaveCount(3)
        expect(await pressed(page)).toEqual([null, null, null])
    })
})
