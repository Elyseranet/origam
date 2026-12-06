import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/window-item-phantom-transitions.spec.ts` (Histoire, #1727 L7a).
 *
 * Regression spec for issue #475 — "phantom transition names".
 *
 * `<OrigamWindowItem>`'s story AND doc both documented
 * `transition="origam-fade-transition"` / `"origam-scale-rotate-transition"`
 * as valid transition names, but NO CSS rule for either class existed
 * anywhere in the bundle — selecting either produced a hard cut, zero
 * animation, zero error. `<OrigamCarouselItem>` shares the exact same
 * defect (it forwards `transition`/`reverseTransition` straight through to
 * `<OrigamWindowItem>`, so the same CSS fixes both).
 *
 * This CANNOT be proven in jsdom (TU/vitest) — jsdom applies no real CSS
 * cascade and resolves no `var(...)` — hence a real browser.
 *
 * Method: this spec proves the underlying claim directly — that a REAL,
 * correctly-computed CSS rule now exists for each promised class name, in
 * the actual bundled stylesheet the bench loads. That is exactly the gap the
 * issue measured (`grep` returning 0 matches) and exactly what must now be non-zero.
 *
 * Scene: WindowItem Variant index 3 "Default" (the playground).
 */
const scene = loadScenes('window-item-phantom-transitions')
const KEY = 'OrigamWindowItem::3'

test.describe('OrigamWindowItem — origam-fade-transition / origam-scale-rotate-transition CSS (#475)', () => {
    test('the bench stylesheet defines real, working CSS for both promised transition names', async ({ page }) => {
        await openBench(page, scene(KEY), true)
        await expect(page.locator('.origam-window').first()).toBeVisible({ timeout: 12000 })

        const probe = async (enterFromClass: string, leaveToClass: string) => {
            return page.evaluate(({ enterFromClass, leaveToClass }) => {
                const enterEl = document.createElement('div')
                enterEl.className = enterFromClass
                document.body.appendChild(enterEl)
                const enterFromOpacity = getComputedStyle(enterEl).opacity
                document.body.removeChild(enterEl)

                const leaveEl = document.createElement('div')
                leaveEl.className = leaveToClass
                document.body.appendChild(leaveEl)
                const leaveToPosition = getComputedStyle(leaveEl).position
                document.body.removeChild(leaveEl)

                return { enterFromOpacity, leaveToPosition }
            }, { enterFromClass, leaveToClass })
        }

        const fade = await probe('origam-fade-transition-enter-from', 'origam-fade-transition-leave-to')
        expect(fade.enterFromOpacity).toBe('0')
        expect(fade.leaveToPosition).toBe('absolute')

        const scaleRotate = await probe('origam-scale-rotate-transition-enter-from', 'origam-scale-rotate-transition-leave-to')
        expect(scaleRotate.enterFromOpacity).toBe('0')
        expect(scaleRotate.leaveToPosition).toBe('absolute')
    })

    test('sanity — an UNRELATED, never-promised class name has no matching CSS (the probe itself is discriminating)', async ({ page }) => {
        await openBench(page, scene(KEY), true)
        await expect(page.locator('.origam-window').first()).toBeVisible({ timeout: 12000 })

        const result = await page.evaluate(() => {
            const el = document.createElement('div')
            el.className = 'origam-this-class-does-not-exist-enter-from'
            document.body.appendChild(el)
            const opacity = getComputedStyle(el).opacity
            document.body.removeChild(el)
            return opacity
        })

        // No rule targets this class — default computed opacity is 1, not 0.
        expect(result).toBe('1')
    })
})
