import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { btn } from './_support/btn-scenes'

/**
 * #2096 — documented behaviour: the active state darkens `bgColor`, and `:active="{ bgColor, color }"`
 * paints the exact colours. The JSDoc of `bgColor` / `active` states what these tests measure.
 */
const EXACT = { bgColor: '#336699', color: '#ffffff' }
const REST = 'rgb(51, 102, 153)'

const painted = (page: Page) => page.locator('.origam-btn').evaluateAll(els => els.map((el) => {
    const c = getComputedStyle(el)
    return [c.backgroundColor, c.color]
}))

const toggle = (props: Record<string, unknown>) => instance('OrigamBtnToggle', { modelValue: 1 }, {
    id: 'toggle',
    children: { default: [btn({ value: 1, text: 'One', ...props }, { id: 'a' }), btn({ value: 2, text: 'Two', ...props }, { id: 'b' })] }
})

test.describe('#2096 — active state and bgColor', () => {
    test('a lone active button: darkened alone, exact with an `active` object', async ({ page }) => {
        await openBench(page, btn({ ...EXACT, active: true, text: 'A' }, { id: 'one' }))
        await expect.poll(async () => (await painted(page))[0][0]).toMatch(/^color\(srgb 0\.14 0\.28 0\.42\)/)

        await openBench(page, btn({ ...EXACT, active: { enabled: true, ...EXACT }, text: 'A' }, { id: 'one' }))
        await expect.poll(() => painted(page)).toEqual([[REST, 'rgb(255, 255, 255)']])
    })

    test('the selected segment of a toggle: same rule, no `enabled` needed', async ({ page }) => {
        await openBench(page, toggle(EXACT))
        await expect.poll(async () => (await painted(page))[0][0]).not.toBe(REST)

        await openBench(page, toggle({ ...EXACT, active: EXACT }))
        await expect.poll(async () => (await painted(page))[0]).toEqual([REST, 'rgb(255, 255, 255)'])

        await page.getByRole('button', { name: 'Two' }).click()
        await page.mouse.move(0, 0)
        await expect.poll(async () => (await painted(page))[1]).toEqual([REST, 'rgb(255, 255, 255)'])
    })

    test('an intent repeated in `active` keeps its darker active rung', async ({ page }) => {
        const read = async (active: unknown) => {
            await openBench(page, btn({ bgColor: 'primary', active, text: 'A' }, { id: 'one' }))
            await page.waitForTimeout(600)
            return (await painted(page))[0][0]
        }
        const rest = await read(false)
        expect(await read({ enabled: true, bgColor: 'primary' })).not.toBe(rest)
    })
})
