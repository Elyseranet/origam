import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Browser proof that `origin` (tickets #538/#548) actually anchors the
 * `scale(...)` on `<OrigamTranslateScale>` — the ONE component out of the
 * 8-component `origin` audit where the prop has something to anchor on.
 *
 * The `Design` Variant drives BOTH of `applyOrigin`'s call sites:
 *   - `!hasTarget` -> CSS-only path, `events.onBeforeEnter = applyOrigin` directly.
 *   - `hasTarget`  -> WAAPI path, `applyOrigin` called from `handleBeforeEnter`
 *     before `getDimensions()` / `animate()` run.
 *
 * We assert on the element's INLINE `transformOrigin` style — the literal value
 * `applyOrigin` writes (`el.style.transformOrigin = props.origin`). Only a real
 * browser also proves the class renders `scale(...)` around it and that Vue's
 * real `<transition>` machinery drives the path.
 *
 * Migrated from `e2e/translate-scale-origin.spec.ts` (#1727, L7b): the toggle
 * and the tuple `target` live in the `test:TranslateScaleToggle` fixture; the
 * `Origin` HstText, the `Use target` HstCheckbox and the two HstNumbers become
 * `setProps`.
 */
const open = async (page: Page) => {
    await openBench(page, instance('test:TranslateScaleToggle', {}, { id: 'ts' }))
}

const targetEl = (page: Page) => page.locator('[data-cy="target-design"]')

const originOf = (page: Page) => targetEl(page).evaluate((el: HTMLElement) => el.style.transformOrigin)

test.describe('OrigamTranslateScale — origin prop, real browser (#538/#548)', () => {
    test('CSS-only path (no target): transform-origin is set on the entering element', async ({ page }) => {
        await open(page)

        await setProps(page, 'ts', { origin: '20% 80%' })

        // The scale class only lives on the element during the enter transition, so
        // it is recorded as it appears rather than read after the fact (racy).
        await page.evaluate(() => {
            const w = window as unknown as { __scaleClassSeen?: boolean }
            w.__scaleClassSeen = false
            new MutationObserver(() => {
                if (document.querySelector('[data-cy="target-design"]')?.className.includes('origam-transition--transform-scale')) w.__scaleClassSeen = true
            }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] })
        })

        await page.locator('[data-cy="toggle-design"]').click()
        await expect(targetEl(page)).toBeVisible()

        expect(await originOf(page)).toBe('20% 80%')

        // Sanity: the CSS-only path is really the one that ran — the scale class was
        // present on the entering element.
        await expect.poll(() => page.evaluate(() => (window as unknown as { __scaleClassSeen?: boolean }).__scaleClassSeen)).toBe(true)
    })

    test('WAAPI path (target set): transform-origin is set on the element before the animation runs', async ({ page }) => {
        await open(page)

        await setProps(page, 'ts', { origin: 'left top', useTarget: true, targetX: 200, targetY: 100 })

        await page.locator('[data-cy="toggle-design"]').click()
        await expect(targetEl(page)).toBeVisible()

        expect(await originOf(page)).toBe('left top')
    })

    test('baseline: transform-origin stays empty when origin is not set (CSS-only path)', async ({ page }) => {
        await open(page)

        await page.locator('[data-cy="toggle-design"]').click()
        await expect(targetEl(page)).toBeVisible()

        expect(await originOf(page)).toBe('')
    })
})
