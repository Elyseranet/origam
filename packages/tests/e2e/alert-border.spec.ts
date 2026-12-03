import { expect, test } from '@playwright/test'

import { selectHstOption } from './_support/histoire-controls'

/**
 * #1653 — the `border` prop of `<OrigamAlert>` paints. The scoped rule reads
 * `--origam-alert---border-*-width` (0 in light.css), so a utility class alone
 * loses to it; the computed width is the verdict (jsdom never resolves var()).
 */
const STORY = '/stories/story/components-stories-alert-origamalert-story-vue'

const widths = (alert: import('@playwright/test').Locator) =>
    alert.evaluate((el) => {
        const cs = getComputedStyle(el)
        return [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(parseFloat)
    })

const CASES: Array<[string, number[]]> = [
    ['Border (legacy boolean → thin)', [1, 1, 1, 1]],
    ['Width — thin (utility, 1px)', [1, 1, 1, 1]],
    ['Width — thick (utility, 2px)', [2, 2, 2, 2]],
    ['Width — 4px', [4, 4, 4, 4]],
    ['Position — left', [0, 0, 0, 1]]
]

test.describe('OrigamAlert — border prop (#1653)', () => {
    test.setTimeout(90000)

    for (const [label, expected] of CASES) {
        test(`border "${label}" paints ${expected.join('/')}`, async ({ page }) => {
            await page.goto(STORY)
            await page.waitForLoadState('networkidle')
            await page.getByText('Design', { exact: true }).first().click()
            await page.waitForTimeout(800)
            await selectHstOption(page, 'Border', label)
            await page.waitForTimeout(500)
            const alert = page.frameLocator('iframe[src*="__sandbox"]').locator('.origam-alert').first()
            await expect(alert).toBeVisible({ timeout: 20000 })
            expect(await widths(alert)).toEqual(expected)
        })
    }
})
