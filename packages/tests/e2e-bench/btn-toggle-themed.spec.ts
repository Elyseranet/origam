import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { btn } from './_support/btn-scenes'

/**
 * #1848 — the active segment of an OrigamBtnToggle keeps its fill and colour,
 * with and without `color` / `bgColor` on the toggle.
 *
 * ⚠️ The bench registers only `origamTheme`, whose `origam-btn` block names no
 * `bgColor`: the themed-`bgColor` A/B (red on 2.50.1, green after) lives in
 * `TU/components/Btn/OrigamBtnToggle.themed-active.spec.ts`. This spec pins the
 * browser-side outcome for what the bench CAN express.
 */
const scene = (props: Record<string, unknown>) =>
    instance('OrigamBtnToggle', { modelValue: 1, mandatory: true, ...props }, {
        id: 'toggle',
        children: { default: [1, 2].map(value => btn({ value, text: `Seg ${value}` }, { id: `t-${value}` })) }
    })

const paint = (page: Page, nth: number) =>
    page.locator('.origam-btn').nth(nth).evaluate(el => {
        const s = getComputedStyle(el)
        return { bg: s.backgroundColor, color: s.color }
    })

for (const props of [{}, { color: 'primary' }, { bgColor: 'primary' }, { color: 'primary', bgColor: 'primary' }]) {
    test(`active segment keeps its fill and colour (${JSON.stringify(props)})`, async ({ page }) => {
        await openBench(page, scene(props))
        await expect(page.locator('.origam-btn--active')).toHaveCount(1)
        const active = await paint(page, 0)
        const idle = await paint(page, 1)
        if (props.bgColor) {
            // the fill is present on the selected segment
            expect(active.bg).not.toBe('rgba(0, 0, 0, 0)')
        }
        // a toggle never turns the selected segment's text transparent / unreadable
        expect(active.color).not.toBe('rgba(0, 0, 0, 0)')
        if (props.color) expect(active.color).toBe(idle.color)
    })
}
