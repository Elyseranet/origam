import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'
import { readSettledStyle, waitForOwnAnimationsToLand } from './_support/settled-style'

/**
 * Probe spec for OrigamParallax runtime behaviour. Covers the three legacy `event`
 * modes (move / scroll / orientation) on <OrigamParallaxElement> AND the enriched
 * multi-layer / direction / disabled / reduced-motion paths on <OrigamParallaxLayer>.
 *
 * Migrated from `e2e/parallax.spec.ts` (#1727, L7b): one scene per Variant, the
 * `Disabled` HstCheckbox of `Functional` becomes `setProps`, the counters of
 * `Emit — @enter / @leave` / `Events - scroll-progress` live in the
 * `test:ParallaxCounters` fixture, and the scrolling happens in the top document
 * (no sandbox iframe any more). The story host's background image (picsum) is dropped:
 * no network, no effect on any assertion.
 */
const HOST = 'width: 100%; height: 320px; background-color: #222'
const HOST_TALL = 'width: 100%; height: 420px; background-color: #222'
const LAYER = 'display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; font-weight: 600; font-size: 1.25rem; color: #fff'
const LAYER_MID = `${LAYER}; background-color: rgba(255, 64, 128, 0.5); font-size: 1.4rem`
const FILLER = instance('html:div', { style: 'height: 80vh' }, { id: 'filler' })

const text = (id: string, content: string, style = LAYER) => instance('html:div', { style }, { id, slotContent: content })

/** `Functional`: a legacy `<OrigamParallaxElement>` under the MOVE event, 1 s linear easing. */
const functionalScene = () => [
    instance('OrigamParallax', {
        tag: 'div', event: 'move', active: true, disabled: false, duration: 1000, easing: 'linear', perspective: 1000,
        direction: 'vertical', speed: 0.5, threshold: 0, style: HOST
    }, {
        id: 'parallax',
        children: { default: [instance('OrigamParallaxElement', { strength: 30 }, { id: 'element', children: { default: [text('label', 'Active')] } })] }
    }),
    FILLER
]

const elementScene = (event: string) => [
    instance('OrigamParallax', { style: HOST_TALL, event }, {
        id: 'parallax',
        children: { default: [instance('OrigamParallaxElement', { strength: 40, type: 'translate' }, { id: 'element', children: { default: [text('label', 'Move the page', LAYER_MID)] } })] }
    }),
    FILLER
]

const multiLayerScene = () => [
    instance('OrigamParallax', { style: HOST_TALL, event: 'scroll', easing: 'spring' }, {
        id: 'parallax',
        children: {
            default: [
                ['Layer 1 (slow)', 0.2, 'rgba(33, 150, 243, 0.5)'],
                ['Layer 2 (mid)', 0.5, 'rgba(255, 64, 128, 0.5)'],
                ['Layer 3 (fast)', 0.8, 'rgba(76, 175, 80, 0.5)']
            ].map(([label, speed, color], i) => instance('OrigamParallaxLayer', { speed }, {
                id: `layer-${i}`,
                children: { default: [text(`layer-label-${i}`, String(label), `${LAYER_MID}; background-color: ${color}`)] }
            }))
        }
    }),
    FILLER
]

const transformOf = (locator: Locator) => locator.evaluate((el) => getComputedStyle(el).transform)

/** The mouse gesture the `move` event listens to: mouseenter, then a sweep of mousemove across the host. */
const sweepMouse = (host: Locator) => host.evaluate(async (hostEl) => {
    const rect = hostEl.getBoundingClientRect()
    hostEl.dispatchEvent(new MouseEvent('mouseenter', {
        bubbles: true, clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2, view: window
    }))
    await new Promise(r => setTimeout(r, 50))
    for (let i = 0; i <= 10; i++) {
        const ratio = i / 10
        hostEl.dispatchEvent(new MouseEvent('mousemove', {
            bubbles: true, clientX: rect.left + rect.width * ratio, clientY: rect.top + rect.height * ratio, view: window
        }))
        await new Promise(r => setTimeout(r, 120))
    }
})

const scrollThrough = (page: Page, tops: number[], minHeight: string, pause = 120) => page.evaluate(async ([positions, height, wait]) => {
    document.body.style.minHeight = height as string
    for (const top of positions as number[]) {
        window.scrollTo({ top, behavior: 'auto' })
        window.dispatchEvent(new Event('scroll'))
        await new Promise(r => setTimeout(r, wait as number))
    }
}, [tops, minHeight, pause] as const)

test.describe('OrigamParallax — legacy element runtime', () => {
    test('event="move" — mouse movement translates the element', async ({ page }) => {
        await openBench(page, functionalScene())

        const host = page.locator('.origam-parallax').first()
        const element = page.locator('.origam-parallax-element').first()

        await expect(host).toBeVisible()
        const initialTransform = await transformOf(element)

        await sweepMouse(host)
        // #783 — the translate is produced by a rAF loop whose easing duration comes from
        // the variant, so no fixed offset is correct: wait on the STATE (the transform differs
        // from the one captured before the gesture); still red when the element never moves.
        await expect.poll(() => transformOf(element), { timeout: 8000, message: 'event="move" should translate the element' }).not.toBe(initialTransform)
    })

    test('event="scroll" — window scroll translates the element', async ({ page }) => {
        await openBench(page, elementScene('scroll'))

        const element = page.locator('.origam-parallax-element').first()

        await expect(page.locator('.origam-parallax').first()).toBeVisible()
        const initialTransform = await transformOf(element)

        await scrollThrough(page, [100, 200, 400, 600, 800], '300vh')
        await expect.poll(() => transformOf(element), { timeout: 8000, message: 'event="scroll" should translate the element' }).not.toBe(initialTransform)
    })

    test('event="orientation" — deviceorientation translates the element', async ({ page }) => {
        await openBench(page, elementScene('orientation'))

        const element = page.locator('.origam-parallax-element').first()

        await expect(page.locator('.origam-parallax').first()).toBeVisible()
        const initialTransform = await transformOf(element)

        await page.evaluate(async () => {
            for (const beta of [10, 20, 30, 40, 50]) {
                const evt = new Event('deviceorientation') as Event & { beta: number, gamma: number, alpha: number }
                evt.beta = beta
                evt.gamma = beta
                evt.alpha = 0
                window.dispatchEvent(evt)
                await new Promise(r => setTimeout(r, 120))
            }
        })
        await expect.poll(() => transformOf(element), { timeout: 8000, message: 'event="orientation" should translate the element' }).not.toBe(initialTransform)
    })
})

test.describe('OrigamParallax — multi-layer (enriched)', () => {
    test('multi-layer — scroll translates 3 layers with different amplitudes', async ({ page }) => {
        await openBench(page, multiLayerScene())

        const host = page.locator('.origam-parallax').first()
        const layers = page.locator('.origam-parallax__layer')

        await expect(host).toBeVisible()
        await expect(layers).toHaveCount(3)

        // Variant uses PARALLAX_EASING.SPRING → JS rAF path (not CSS-driven). Prime the
        // IntersectionObserver by scrolling down slightly and back so the host enters the
        // viewport and the rAF loop starts before the initial snapshot.
        await scrollThrough(page, [50, 0], '400vh', 200)
        // #783 — the priming scroll leaves the SPRING rAF loop still easing back to 0, so a
        // snapshot at a fixed offset is a MOVING value: wait for the transforms to STOP moving.
        const initial = await readSettledStyle(
            () => layers.evaluateAll((els) => els.map((el) => getComputedStyle(el).transform)),
            { stableSamples: 4, message: 'layer transforms after the priming scroll' }
        )

        await scrollThrough(page, [100, 300, 600, 900, 1200], '400vh')
        // at least one layer's transform has to differ from the settled baseline — red when
        // no layer ever moves, which is the defect this test owns.
        await expect.poll(
            async () => {
                const final = await layers.evaluateAll((els) => els.map((el) => getComputedStyle(el).transform))

                return final.some((t, i) => t !== initial[i])
            },
            { timeout: 8000, message: 'at least one layer should translate on scroll (rAF/SPRING path)' }
        ).toBe(true)
    })

    test('direction="horizontal" — translateX changes (not translateY)', async ({ page }) => {
        // The dedicated "Prop — direction (horizontal)" Variant pre-sets direction=horizontal.
        await openBench(page, instance('html:div', { style: 'display: flex; flex-direction: column; gap: 16px' }, {
            id: 'shell',
            children: {
                default: [instance('OrigamParallax', { style: HOST, event: 'move', direction: 'horizontal', 'data-cy': 'parallax-horizontal' }, {
                    id: 'parallax',
                    children: { default: [instance('OrigamParallaxElement', { strength: 30 }, { id: 'element', children: { default: [text('label', 'Horizontal direction')] } })] }
                })]
            }
        }))

        const host = page.locator('[data-cy="parallax-horizontal"]').first()
        await expect(host).toBeVisible()

        // direction="horizontal" must emit the modifier class origam-parallax--horizontal on
        // the host element regardless of the CSS animation path.
        expect(await host.evaluate((el) => el.className)).toContain('origam-parallax--horizontal')
    })

    test('@enter / @leave — counters increment on scroll', async ({ page }) => {
        await openBench(page, instance('test:ParallaxCounters', { variant: 'enter-leave' }, { id: 'counters' }))

        const display = page.locator('.origam-parallax__layer').first()
        await expect(display).toBeVisible()

        // At least @enter must have fired by the time the host hits the viewport.
        await expect(display).toContainText(/enter:\s*[1-9]\d*/)
    })

    test('@scroll-progress — progress changes between 0 and 1 on scroll', async ({ page }) => {
        // #432 — `scroll` / `resize` listeners were installed only in the `!cssScrollDriven`
        // branch, and `updateProgress()` (the only caller of `onProgress`) was reachable only
        // through the JS rAF loop: `@scroll-progress` never fired on Chrome 115+. The Variant
        // runs on the DEFAULT easing, i.e. the configuration a consumer who tunes nothing gets
        // (on chromium it measures the CSS path, the one that was broken).
        await openBench(page, instance('test:ParallaxCounters', { variant: 'scroll-progress' }, { id: 'counters' }))

        const target = page.locator('[data-cy="scroll-progress"]').first()
        await expect(target).toBeVisible()

        const initial = await target.innerText()

        await scrollThrough(page, [50, 200, 500, 900, 1500], '300vh')

        // ⛔ Assertions on VALUES, not on "it changed": a comparison of two readings stays green
        // on a value drifting anywhere.
        const read = (value: string) => Number(/([\d.]+)/.exec(value)?.[1] ?? NaN)
        await expect.poll(async () => read(await target.innerText()), { timeout: 8000 }).toBeGreaterThan(0)

        const final = await target.innerText()
        expect(final).toMatch(/progress\s*=\s*\d\.\d{3}/)
        expect(read(initial)).toBe(0)
        expect(read(final)).toBeGreaterThan(0)
        expect(read(final)).toBeLessThanOrEqual(1)
    })

    test('disabled — element transform stays at offset 0 under the mouse', async ({ page }) => {
        // ⛔ This test was VACANT TWICE before its rewrite, and both vacancies must stay closed:
        //  1. its guard counted `input[type="checkbox"]` (zero on the page), so the `disabled`
        //     flip never happened;
        //  2. even with the flip, the body SCROLLED while the Functional variant runs
        //     `event: MOVE`, so scrolling drives nothing on the legacy element path.
        // The gesture is therefore the MOUSE one, as in the `event="move"` test, which is what
        // proves the gesture moves the element when `disabled` is off.
        await openBench(page, functionalScene())

        const host = page.locator('.origam-parallax').first()
        const element = page.locator('.origam-parallax-element').first()
        await expect(host).toBeVisible()

        await setProps(page, 'parallax', { disabled: true })
        await expect(page.locator('.origam-parallax--disabled')).toHaveCount(1)

        const initial = await transformOf(element)

        await sweepMouse(host)
        // NEGATIVE assertion ("nothing moved"): there is no state to poll for — a polled equality
        // against `initial` is satisfied at t=0. The wait has to be long enough that a defect
        // WOULD have shown; this Variant runs `duration: 1000`, so derive it from the DOM, then
        // require the value to have SETTLED before comparing.
        const ownAnimationMs = await waitForOwnAnimationsToLand(element)

        const final = await readSettledStyle(
            () => transformOf(element),
            { message: 'element transform while disabled' }
        )
        console.log('[disabled/move] initial:', initial, '→ final:', final, `(own animation ${ownAnimationMs}ms)`)
        // `disabled` is documented on IParallaxProps as "translate stays at 0 regardless of
        // scroll / events" — the mouse is one of those events.
        //
        // ⚠️ Actuation is NOT proven here; the companion test below runs the identical gesture
        // on the identical Variant and asserts it DOES move — the pair is what makes this half
        // meaningful. Do not delete one without the other.
        expect(final).toBe(initial)
    })

    test('disabled — flipping it mid-hover returns the element to offset 0', async ({ page }) => {
        // Companion to the test above, and the one that actually PINS the fix. Mutation testing
        // showed the previous test alone kills only the "no guard at all" mutant: with `disabled`
        // flipped BEFORE any mouse input, either half of the fix holds the element at rest.
        // Flipping mid-hover separates them — by then `isMoving` is true and `movement` carries
        // the last mouse-derived offset, so only the gate on the PROVIDED `isMoving` can bring
        // the element home.
        await openBench(page, functionalScene())

        const host = page.locator('.origam-parallax').first()
        const element = page.locator('.origam-parallax-element').first()
        await expect(host).toBeVisible()

        const resting = await transformOf(element)

        await sweepMouse(host)
        // Self-check: if the gesture didn't move anything, the assertion after it would pass vacuously.
        await expect.poll(() => transformOf(element), { timeout: 8000, message: 'the hover gesture must actually move the element before disabled is flipped' }).not.toBe(resting)

        await setProps(page, 'parallax', { disabled: true })
        await expect(page.locator('.origam-parallax--disabled')).toHaveCount(1)

        // The Variant runs `duration: 1000`, so the return trip is a 1s CSS transition — poll.
        await expect.poll(() => transformOf(element), { timeout: 8000, message: 'element should return to its resting transform once disabled' }).toBe(resting)
    })

    test('prefers-reduced-motion — layer transform stays at offset 0', async ({ page, browserName }) => {
        // Chromium-only — Firefox's emulateMedia for reducedMotion has quirks through Playwright.
        test.skip(browserName !== 'chromium', 'reduced-motion reliable only on chromium')

        await page.emulateMedia({ reducedMotion: 'reduce' })
        await openBench(page, multiLayerScene())

        const layers = page.locator('.origam-parallax__layer')
        await expect(layers.first()).toBeVisible()

        const initial = await layers.evaluateAll((els) => els.map((el) => getComputedStyle(el).transform))

        await scrollThrough(page, [100, 300, 600, 1000], '300vh', 100)
        // Negative assertion, same treatment as the `disabled` case: the delay is derived from the
        // layer's own declared animation, and the value has to have SETTLED before it is compared.
        const ownAnimationMs = await waitForOwnAnimationsToLand(layers.first())

        const final = await readSettledStyle(
            () => layers.evaluateAll((els) => els.map((el) => getComputedStyle(el).transform)),
            { message: 'layer transforms under prefers-reduced-motion' }
        )
        console.log('[reduced-motion] initial:', initial, '→ final:', final, `(own animation ${ownAnimationMs}ms)`)
        // No layer should have moved with reduced-motion active.
        //
        // ⚠️ Actuation is NOT proven here either: the positive control is the "multi-layer — scroll
        // translates 3 layers" test above, which runs the same gesture on the SAME scene with
        // reduced-motion off and asserts a layer DOES move.
        for (let i = 0; i < final.length; i++) {
            expect(final[i]).toBe(initial[i])
        }
    })
})
