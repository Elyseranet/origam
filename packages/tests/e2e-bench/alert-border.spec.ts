import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1653 — the `border` prop of `<OrigamAlert>` paints. The scoped rule reads
 * `--origam-alert---border-*-width` (0 in light.css), so a utility class alone
 * loses to it; the computed width is the verdict (jsdom never resolves var()).
 *
 * Migrated from `e2e/alert-border.spec.ts` (#1727). There, the test opened the
 * `Design` Variant and picked an option in the `Border` `HstSelect`; here it
 * opens the same Variant as a scene and sets the SAME value on the mounted
 * instance (`setProps`, no remount) — the value each label stood for in
 * `packages/stories/const/border.const.ts`.
 */
const DESIGN = instance('OrigamAlert', { text: 'Alert message.', title: 'Alert title' }, { id: 'alert' })

const widths = (alert: import('@playwright/test').Locator) =>
    alert.evaluate((el) => {
        const cs = getComputedStyle(el)
        return [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(parseFloat)
    })

const CASES: Array<[string, boolean | string | number, number[]]> = [
    ['Border (legacy boolean → thin)', true, [1, 1, 1, 1]],
    ['Width — thin (utility, 1px)', 'thin', [1, 1, 1, 1]],
    ['Width — thick (utility, 2px)', 'thick', [2, 2, 2, 2]],
    ['Width — 4px', 4, [4, 4, 4, 4]],
    ['Position — left', 'left', [0, 0, 0, 1]]
]

test.describe('OrigamAlert — border prop (#1653)', () => {
    for (const [label, border, expected] of CASES) {
        test(`border "${label}" paints ${expected.join('/')}`, async ({ page }) => {
            await openBench(page, DESIGN)
            const alert = page.locator('.origam-alert').first()
            await expect(alert).toBeVisible()
            await setProps(page, 'alert', { border })
            await expect.poll(() => widths(alert)).toEqual(expected)
        })
    }
})
