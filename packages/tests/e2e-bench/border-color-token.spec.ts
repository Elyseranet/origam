import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

// #1847 / #1853 — `useBorder` must not inline `border-color: currentColor`:
// the component colour token paints a bare border, an explicit colour still wins.
const TOKEN = 'rgb(1, 2, 3)'

const CASES: Array<{ label: string, props: Record<string, unknown>, side: 'top' | 'left' }> = [
    { label: 'border: true', props: { border: true }, side: 'top' },
    { label: 'border: thin', props: { border: 'thin' }, side: 'top' },
    { label: 'border: thick', props: { border: 'thick' }, side: 'top' },
    { label: 'border: 4', props: { border: 4 }, side: 'top' },
    { label: 'border: top (direction)', props: { border: 'top' }, side: 'top' },
    { label: 'borderTop: 3', props: { borderTop: 3 }, side: 'top' },
    { label: 'borderLeft: true', props: { borderLeft: true }, side: 'left' },
    { label: 'border: "2px solid" (no colour)', props: { border: '2px solid' }, side: 'top' }
]

const COMPONENTS: Array<{ name: string, selector: string, token: string }> = [
    { name: 'OrigamCard', selector: '.origam-card', token: '--origam-card---border-color' },
    { name: 'OrigamChip', selector: '.origam-chip', token: '--origam-chip---border-color' },
    { name: 'OrigamDataList', selector: '.origam-data-list', token: '--origam-data-list---border-color' }
]

const setToken = (page: Page, token: string) =>
    page.evaluate(([t, v]) => document.documentElement.style.setProperty(t, v), [token, TOKEN])

const read = (page: Page, selector: string, side: string) =>
    page.locator(selector).first().evaluate((el, s) => getComputedStyle(el).getPropertyValue(`border-${s}-color`), side)

for (const cmp of COMPONENTS) {
    test.describe(`${cmp.name} — border colour comes from the token (#1847 #1853)`, () => {
        test.setTimeout(45000)

        for (const c of CASES) {
            test(`${c.label}: token wins over currentColor`, async ({ page }) => {
                await openBench(page, instance(cmp.name, { ...c.props }))
                await setToken(page, cmp.token)
                await expect.poll(() => read(page, cmp.selector, c.side)).toBe(TOKEN)
            })
        }

        test('explicit borderColor beats the token', async ({ page }) => {
            await openBench(page, instance(cmp.name, { border: true, borderColor: 'rgb(200, 0, 0)' }))
            await setToken(page, cmp.token)
            await expect.poll(() => read(page, cmp.selector, 'top')).toBe('rgb(200, 0, 0)')
        })

        test('shorthand colour beats the token', async ({ page }) => {
            await openBench(page, instance(cmp.name, { border: '2px solid #00c800' }))
            await setToken(page, cmp.token)
            await expect.poll(() => read(page, cmp.selector, 'top')).toBe('rgb(0, 200, 0)')
        })
    })
}
