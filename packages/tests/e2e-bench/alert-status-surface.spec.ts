import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1654 — the status surface of `<OrigamAlert>` is expressible.
 * (a) a redeclared `--origam-alert--success---bg/fg` paints;
 * (b) an explicit `bgColor` beats the status.
 * Verdicts are measured in a real browser: jsdom never resolves `var()`.
 *
 * Migrated from `e2e/alert-status-surface.spec.ts` (#1727, L7b): the `Status` /
 * `Bg Color` HstSelects of the `Design` Variants become `setProps`.
 */
const openAlert = async (page: Page) => {
    await openBench(page, instance('OrigamAlert', { text: 'Alert message.', title: 'Alert title' }, { id: 'alert' }))
    await setProps(page, 'alert', { status: 'success' })
    const alert = page.locator('.origam-alert').first()
    await expect(alert).toBeVisible()
    return alert
}

test.describe('OrigamAlert — status surface (#1654)', () => {
    test('(a) a redeclared status token paints the surface', async ({ page }) => {
        const alert = await openAlert(page)
        await alert.evaluate((el) => {
            const s = el.ownerDocument.createElement('style')
            s.textContent = '.origam-alert { --origam-alert--success---bg: rgb(1, 2, 3); --origam-alert--success---fg: rgb(250, 251, 252) }'
            el.ownerDocument.head.appendChild(s)
        })
        await expect(alert).toHaveCSS('background-color', 'rgb(1, 2, 3)')
        await expect(alert).toHaveCSS('color', 'rgb(250, 251, 252)')
    })

    test('(b) an explicit bgColor beats the status', async ({ page }) => {
        const alert = await openAlert(page)
        const statusBg = await alert.evaluate((el) => getComputedStyle(el).backgroundColor)
        await setProps(page, 'alert', { bgColor: 'warning' })

        const read = () => alert.evaluate((el) => {
            const p = el.ownerDocument.createElement('div')
            p.style.backgroundColor = 'var(--origam-color__feedback--warning---bg)'
            el.parentElement!.appendChild(p)
            const expected = getComputedStyle(p).backgroundColor
            p.remove()
            return { actual: getComputedStyle(el).backgroundColor, expected }
        })
        await expect.poll(async () => { const r = await read(); return r.actual === r.expected }).toBe(true)
        expect((await read()).expected).not.toBe(statusBg)
    })

    // Non-regression: the default `statusForcesIntent = true` still forces the
    // intent on the other consumers of useStateEffect (Btn here).
    test('Btn: status still forces its intent over an explicit bgColor', async ({ page }) => {
        await openBench(page, instance('OrigamBtn', { color: 'white', bgColor: 'primary', text: 'Button' }, { id: 'btn' }))
        await setProps(page, 'btn', { bgColor: 'warning' })
        await setProps(page, 'btn', { status: 'error' })
        const btn = page.locator('.origam-btn').first()
        await expect(btn).toBeVisible()

        const read = () => btn.evaluate((el) => {
            const p = el.ownerDocument.createElement('div')
            p.style.backgroundColor = 'var(--origam-color__feedback--danger---bg)'
            el.parentElement!.appendChild(p)
            const danger = getComputedStyle(p).backgroundColor
            p.style.backgroundColor = 'var(--origam-color__feedback--warning---bg)'
            const warning = getComputedStyle(p).backgroundColor
            p.remove()
            return { actual: getComputedStyle(el).backgroundColor, danger, warning }
        })
        await expect.poll(async () => { const r = await read(); return r.actual === r.danger }).toBe(true)
        const r = await read()
        expect(r.danger).not.toBe(r.warning)
    })
})
