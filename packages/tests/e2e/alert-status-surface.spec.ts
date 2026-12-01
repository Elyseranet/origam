import { expect, test } from '@playwright/test'

import { selectHstOption } from './_support/histoire-controls'

/**
 * #1654 — the status surface of `<OrigamAlert>` is expressible.
 * (a) a redeclared `--origam-alert--success---bg/fg` paints;
 * (b) an explicit `bgColor` beats the status.
 * Verdicts are measured in a real browser: jsdom never resolves `var()`.
 */
const STORY = '/stories/story/components-stories-alert-origamalert-story-vue'

const open = async (page: import('@playwright/test').Page) => {
    await page.goto(STORY)
    await page.waitForLoadState('networkidle')
    await page.getByText('Design', { exact: true }).first().click()
    await page.waitForTimeout(800)
    await selectHstOption(page, 'Status', 'Success')
    await page.waitForTimeout(500)
    const alert = page.frameLocator('iframe[src*="__sandbox"]').locator('.origam-alert').first()
    await expect(alert).toBeVisible({ timeout: 20000 })
    return alert
}

test.describe('OrigamAlert — status surface (#1654)', () => {
    test.setTimeout(90000)

    test('(a) a redeclared status token paints the surface', async ({ page }) => {
        const alert = await open(page)
        await alert.evaluate((el) => {
            const s = el.ownerDocument.createElement('style')
            s.textContent = '.origam-alert { --origam-alert--success---bg: rgb(1, 2, 3); --origam-alert--success---fg: rgb(250, 251, 252) }'
            el.ownerDocument.head.appendChild(s)
        })
        await page.waitForTimeout(500)
        await expect(alert).toHaveCSS('background-color', 'rgb(1, 2, 3)')
        await expect(alert).toHaveCSS('color', 'rgb(250, 251, 252)')
    })

    test('(b) an explicit bgColor beats the status', async ({ page }) => {
        const alert = await open(page)
        const statusBg = await alert.evaluate((el) => getComputedStyle(el).backgroundColor)
        await selectHstOption(page, 'Bg Color', 'Warning')
        await page.waitForTimeout(500)
        const probe = await alert.evaluate((el) => {
            const p = el.ownerDocument.createElement('div')
            p.style.backgroundColor = 'var(--origam-color__feedback--warning---bg)'
            el.parentElement!.appendChild(p)
            const expected = getComputedStyle(p).backgroundColor
            p.remove()
            return { actual: getComputedStyle(el).backgroundColor, expected }
        })
        expect(probe.expected).not.toBe(statusBg)
        expect(probe.actual).toBe(probe.expected)
    })

    // Non-regression: the default `statusForcesIntent = true` still forces the
    // intent on the other consumers of useStateEffect (Btn here).
    test('Btn: status still forces its intent over an explicit bgColor', async ({ page }) => {
        await page.goto('/stories/story/components-stories-btn-origambtn-story-vue')
        await page.waitForLoadState('networkidle')
        await page.getByText('Design', { exact: true }).first().click()
        await page.waitForTimeout(800)
        await selectHstOption(page, 'Bg Color', 'Warning')
        await selectHstOption(page, 'Status', 'Error')
        await page.waitForTimeout(500)
        const btn = page.frameLocator('iframe[src*="__sandbox"]').locator('.origam-btn').first()
        await expect(btn).toBeVisible({ timeout: 20000 })
        const r = await btn.evaluate((el) => {
            const p = el.ownerDocument.createElement('div')
            p.style.backgroundColor = 'var(--origam-color__feedback--danger---bg)'
            el.parentElement!.appendChild(p)
            const danger = getComputedStyle(p).backgroundColor
            p.style.backgroundColor = 'var(--origam-color__feedback--warning---bg)'
            const warning = getComputedStyle(p).backgroundColor
            p.remove()
            return { actual: getComputedStyle(el).backgroundColor, danger, warning }
        })
        expect(r.danger).not.toBe(r.warning)
        expect(r.actual).toBe(r.danger)
    })
})
