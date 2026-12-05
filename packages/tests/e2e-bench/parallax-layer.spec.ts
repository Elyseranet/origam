import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Regression coverage for #449 — `<OrigamParallaxLayer>`'s `speed` /
 * `offsetX` / `offsetY` used to be captured ONCE, at mount, into the parent's
 * registry. Changing them reactively afterwards had ZERO effect on the running
 * animation: the rAF loop / CSS scroll-driven path both read the frozen registry
 * entry directly, never Vue reactivity.
 *
 * This can only be proven against a REAL browser — jsdom has no
 * IntersectionObserver and no layout engine.
 *
 * Migrated from `e2e/parallax-layer.spec.ts` (#1727, L7b): the `Design` Variant
 * is a scene, the `Speed` / `Offset X` / `Offset Y` HstNumbers become `setProps`
 * on the mounted layer, and the scroll now happens in the top document (there is
 * no sandbox iframe any more).
 */
const open = async (page: Page) => {
    await openBench(page, [
        instance('OrigamParallax', {
            event: 'scroll',
            easing: 'ease-out',
            style: 'width: 100%; height: 420px; background-color: #222'
        }, {
            id: 'parallax',
            children: {
                default: [instance('OrigamParallaxLayer', { tag: 'div', speed: 0.5, offsetX: 0, offsetY: 0 }, {
                    id: 'layer',
                    children: {
                        default: [instance('html:div', {
                            style: 'display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; font-weight: 600; color: #fff'
                        }, { id: 'label', slotContent: 'speed: 0.5 / offsetX: 0 / offsetY: 0' })]
                    }
                })]
            }
        }),
        instance('html:div', { style: 'height: 80vh' }, { id: 'filler' })
    ])
    const layer = page.locator('.origam-parallax__layer').first()
    await expect(layer).toBeVisible()
    return layer
}

test.describe('OrigamParallaxLayer — Design variant renders', () => {
    test('renders the host and the layer', async ({ page }) => {
        await open(page)

        await expect(page.locator('.origam-parallax').first()).toBeVisible()
        await expect(page.locator('.origam-parallax__layer').first()).toBeVisible()
    })
})

// Variant uses PARALLAX_EASING.EASE_OUT — the JS rAF path (never CSS-driven, that
// only ever engages for 'linear'), NON-spring branch: `applyLayerTransforms` sets
// `transform` DIRECTLY from the freshly computed target every frame, no lerp delay.
// (SPRING was rejected: its damped lerp keeps drifting toward a FIXED target after
// any scroll, so "the transform changed" was true even against the pre-fix code.)
const settleAtScroll = (page: Page) => page.evaluate(async () => {
    document.body.style.minHeight = '400vh'
    window.scrollTo({ top: 300, behavior: 'auto' })
    window.dispatchEvent(new Event('scroll'))
    await new Promise(r => setTimeout(r, 300))
})

const transformOf = (layer: import('@playwright/test').Locator) => layer.evaluate((el) => getComputedStyle(el).transform)

test.describe('OrigamParallaxLayer — reactive speed (#449)', () => {
    test('changing speed after mount changes the running transform, at the SAME scroll position', async ({ page }) => {
        const layer = await open(page)
        await settleAtScroll(page)

        const beforeChange = await transformOf(layer)
        await page.waitForTimeout(200)
        expect(await transformOf(layer), 'sanity check: the transform must be STABLE at a fixed scroll position before we touch speed, or a later difference would prove nothing').toBe(beforeChange)

        await setProps(page, 'layer', { speed: 2 })

        await expect.poll(() => transformOf(layer), { message: 'the layer transform must react to the speed change without any further scroll' }).not.toBe(beforeChange)
    })

    test('changing offsetX/offsetY after mount changes the running transform', async ({ page }) => {
        const layer = await open(page)
        await settleAtScroll(page)

        const beforeChange = await transformOf(layer)
        await page.waitForTimeout(200)
        expect(await transformOf(layer), 'sanity check: the transform must be STABLE at a fixed scroll position before we touch offsetX/offsetY, or a later difference would prove nothing').toBe(beforeChange)

        await setProps(page, 'layer', { offsetX: 150, offsetY: 150 })

        await expect.poll(() => transformOf(layer), { message: 'the layer transform must react to offsetX/offsetY changes without any further scroll' }).not.toBe(beforeChange)
    })
})
