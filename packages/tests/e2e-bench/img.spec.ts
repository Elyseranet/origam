import { expect, test, type Page } from '@playwright/test'
import { deflateSync } from 'node:zlib'
import { benchEvents, openBench, setProps } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * OrigamImg — e2e spec.
 *
 * #C7 (lot mineur C2/C8/C7, 2026-09-13) — the story has 14 Variants and
 * NO e2e spec existed at all (`find packages/tests -iname '*img*'`
 * returned nothing before this file). Root CLAUDE.md's "test-as-you-build"
 * rule requires a matching spec per story. Separately, this component's C4
 * (eager theme default) was already fixed (#673, commit 090b7820) — not
 * touched here.
 *
 * #684 (C3) — `responsiveProps` in `OrigamImg.vue` used to be a plain
 * `pick(props, [...])` call in the body of `setup()`, frozen at whatever
 * value 11 props (aspectRatio, contentClass, inline, height, maxHeight,
 * maxWidth, minHeight, minWidth, width, class, style) held at first
 * render. (`inline` was removed from the list in #703 — 10 props today.) Fixed by wrapping it in `computed()`. The "Prop — aspectRatio"
 * test below now MUTATES the control after mount (it used to only read
 * the value frozen at mount, which passed on both broken and fixed code
 * and is exactly the kind of green test root CLAUDE.md warns against). A
 * second test drives Width/Height on the Design Variant to prove the fix
 * isn't limited to the one prop that was measured in the issue.
 *
 * ⛔ NETWORK DEPENDENCE — the paragraph that used to sit here is OBSOLETE and
 * was rewritten under #690 (2026-09-16). It claimed that picsum.photos "never
 * completes" from inside Chromium while `curl` fetched it in ~0.2s. Re-measured
 * on this branch: the image DOES complete in the browser
 * (`img.complete === true`, `naturalWidth === 1600`), at ~620-700 ms from
 * navigation start. Both that old claim and its opposite have been true in this
 * sandbox on unchanged code — which is precisely the problem, and why no test
 * here should depend on the real CDN any more.
 *
 * The lesson generalises past the one test #690 names: a spec that needs the
 * image to be SLOW (to observe a placeholder) or FAST (to observe a loaded
 * state) must create that condition with `page.route`, not hope for it. See
 * the `Slots - Placeholder` test below for the working shape.
 *
 * What the remaining tests in this file do about it:
 *   - NOT tested: whether the real `<img>` ever becomes visible
 *     (`v-show="isLoaded"`, gated on the native `load` event actually
 *     firing) for the tests that still use the live URL — these were written
 *     under the old assumption and were NOT converted to `page.route` in
 *     #690; their scope was deliberately left untouched.
 *   - Tested instead: attributes/computed-styles that resolve BEFORE and
 *     REGARDLESS OF `display:none` (verified directly: `getComputedStyle`
 *     on a `display:none` `<img>` still reports `object-fit`,
 *     `border-radius`, `aspect-ratio` correctly) — these do not depend on
 *     the image byte transfer completing.
 *   - Requests to a genuinely INVALID host (Events - error, Slots - Error)
 *     fail fast regardless (DNS resolution failure, not a data transfer),
 *     so those ARE fully exercised end-to-end.
 *
 * Variant index map (OrigamImg story):
 *    0  Design
 *    1  Functional
 *    2  Events - load
 *    3  Events - loadstart
 *    4  Events - error
 *    5  Slots - Placeholder
 *    6  Slots - Default
 *    7  Slots - Error
 *    8  Prop — src & alt
 *    9  Prop — cover & position
 *   10  Prop — rounded
 *   11  Prop — aspectRatio
 *   12  Prop — lazySrc (preload blur)
 *   13  Prop — gradient
 *   14  Prop — tag (inside a paragraph)
 *   15  Default (playground)
 */

// #1727 L5b — migrated from `e2e/img.spec.ts`: each Histoire Variant the spec opens (the index map above)
// is a scene. An `Hst*` control the spec drove becomes a `setProps` of the value it stood for, on the
// instance `img`. The bench listens to the `load` / `loadstart` / `error` emits (Histoire's `logEvent`).
const SEED = 'https://picsum.photos/seed'
const WIDE = { style: 'max-width: 480px;' }
const img = (props: Record<string, unknown>, content?: Parameters<typeof n>[2]) => n('OrigamImg', props, content, { id: 'img' })

const SCENES: Record<number, ReturnType<typeof n>> = {
    0: img({ src: `${SEED}/origam-img-design/640/360`, alt: 'Design demo', aspectRatio: 16 / 9, cover: true, ...WIDE }),
    // Functional: the image sits inside a paragraph, as a `span` (the story's init-state `tag: 'span'`).
    1: h('p', { style: 'max-width: 640px;' }, [
        img({ src: `${SEED}/origam-img-func/640/360`, alt: 'Functional demo', aspectRatio: 16 / 9, eager: true, cover: true, tag: 'span', style: 'max-width: 240px;' })
    ]),
    3: img({ aspectRatio: 16 / 9, alt: 'Loadstart emit demo', cover: true, eager: true, src: `${SEED}/origam-img-emit-loadstart/640/360`, ...WIDE }),
    4: img({ aspectRatio: 16 / 9, alt: 'Error emit demo', eager: true, src: 'https://this-host-does-not-exist.invalid/broken.png', ...WIDE }),
    5: img({ aspectRatio: 16 / 9, alt: 'Placeholder slot demo', eager: true, src: `${SEED}/origam-img-slot-placeholder/1600/900`, ...WIDE }, {
        placeholder: [h('div', { style: 'display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: var(--origam-color__text---secondary, #4b5563); background: var(--origam-color__surface---overlay, #f3f4f6);' }, 'Loading...')]
    }),
    6: img({ aspectRatio: 16 / 9, alt: 'Default slot overlay demo', cover: true, src: `${SEED}/origam-img-slot-default/640/360`, ...WIDE }, [
        h('div', { style: 'display: flex; align-items: flex-end; height: 100%; padding: 12px; color: white; background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.4));' }, 'Caption overlay')
    ]),
    7: img({ aspectRatio: 16 / 9, alt: 'Error slot demo', eager: true, src: 'https://this-host-does-not-exist.invalid/broken.png', style: 'max-width: 480px; background: var(--origam-color__surface---overlay, #f3f4f6);' }, {
        error: [h('div', { style: 'display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: var(--origam-color__feedback--danger---fg, #b91c1c);' }, 'Failed to load image')]
    }),
    8: img({ alt: 'Demo image', aspectRatio: 16 / 9, src: `${SEED}/origam-img-basic/640/360`, ...WIDE }),
    9: img({ alt: 'Cover demo', aspectRatio: 1, cover: false, src: `${SEED}/origam-img-cover/640/360`, ...WIDE }),
    10: img({ alt: 'Rounded demo', aspectRatio: 1, cover: true, rounded: 'default', src: `${SEED}/origam-img-rounded/640/640`, style: 'max-width: 240px;' }),
    11: img({ alt: 'Aspect ratio demo', aspectRatio: 16 / 9, cover: true, src: `${SEED}/origam-img-ar/640/360`, ...WIDE }),
    12: img({ alt: 'Lazy src demo', aspectRatio: 16 / 9, cover: true, lazySrc: `${SEED}/origam-img-lazy/40/22`, src: `${SEED}/origam-img-lazy/1600/900`, ...WIDE }),
    13: img({ alt: 'Gradient demo', aspectRatio: 16 / 9, cover: true, gradient: 'to bottom, transparent 40%, rgba(0,0,0,0.6) 100%', src: `${SEED}/origam-img-grad/640/360`, ...WIDE }),
    14: h('p', { 'data-cy': 'img-tag-paragraph', style: 'max-width: 640px;' }, [
        n('OrigamImg', { alt: 'Inline demo', 'data-cy': 'img-tag-span', eager: true, src: `${SEED}/origam-img-tag/640/360`, tag: 'span', aspectRatio: 16 / 9, style: 'max-width: 240px;' })
    ]),
    15: img({ src: `${SEED}/origam-img-playground/640/360`, alt: 'Playground', aspectRatio: 16 / 9, cover: true, eager: true, ...WIDE })
}
const sandboxOf = (page: Page): Page => page

/**
 * #690 — the `Slots - Placeholder` Variant's image URL, as a route glob.
 *
 * Matched on the seed rather than the full URL so a change of dimensions in
 * the story does not silently stop the interception (which would make the
 * test green again for the wrong reason — the exact failure mode #690 is
 * about). The spec asserts the route was actually reached, so a genuine
 * mismatch fails loudly instead.
 */
const PLACEHOLDER_IMAGE_GLOB = '**/picsum.photos/seed/origam-img-slot-placeholder/**'

/** Smallest valid PNG body — the point is that it decodes, not what it shows. */
const PNG_1X1 = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64'
)

test.describe('OrigamImg — Design (index 0)', () => {
    test.setTimeout(30000)

    test('renders the root with an accessible name from alt', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-img').first()
        await expect(root).toBeVisible({ timeout: 12000 })
        await expect(root).toHaveAttribute('aria-label', 'Design demo')
    })

    test('Functional — the Aspect Ratio select really drives the render (not a lying control)', async ({ page }) => {
        await openBench(page, SCENES[1])
        const root = sandboxOf(page).locator('.origam-img').first()
        await expect(root).toBeVisible({ timeout: 12000 })
        // #709 — the ratio is now the native `aspect-ratio` property on the
        // root. The rendered value is the ratio ITSELF, no longer its inverted
        // percentage on a sizer child (16/9 used to read "56.25%").
        //
        // Read it NUMERICALLY: `getComputedStyle().aspectRatio` serialises as
        // either a bare number or an `a / b` pair depending on the engine, and
        // pinning one spelling would be pinning a serialisation detail rather
        // than the ratio.
        const read = () => root.evaluate((el) => {
            const raw = getComputedStyle(el).aspectRatio
            const [a, b] = raw.split('/')

            return Number(Math.round(Number(a) / (b === undefined ? 1 : Number(b)) * 1000) / 1000)
        })

        await expect.poll(read).toBeCloseTo(16 / 9, 2)

        await setProps(page, 'img', { aspectRatio: 1 })
        await expect.poll(read).toBeCloseTo(1, 2)

        await setProps(page, 'img', { aspectRatio: 9 / 16 })
        await expect.poll(read).toBeCloseTo(9 / 16, 2)
    })

    test('aspectRatio prop is applied as a real style, not merely accepted', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-img').first()
        await expect(root).toBeVisible({ timeout: 12000 })

        // #709 — `useAspectRatio` now DOES set the modern CSS `aspect-ratio`
        // property on the root. The comment that used to sit here recorded the
        // opposite ("`getComputedStyle(root).aspectRatio` is 'auto' even when
        // the prop works correctly") and asserted on the sizer's 56.25%
        // padding; both the sizer and that padding are gone.
        await expect(root.locator('.origam-responsive__sizer')).toHaveCount(0)

        const applied = await root.evaluate((el) => {
            const r = el.getBoundingClientRect()

            return {
                ratio: getComputedStyle(el).aspectRatio,
                heightOverWidth: r.width ? r.height / r.width : 0
            }
        })

        expect(applied.ratio).not.toBe('auto')
        // A real style, not merely an accepted prop: the box is 16/9.
        expect(applied.heightOverWidth).toBeCloseTo(9 / 16, 2)
    })
})

test.describe('OrigamImg — Functional (index 1)', () => {
    test.setTimeout(30000)

    test('eager sets the native loading="eager" attribute (skips IntersectionObserver)', async ({ page }) => {
        await openBench(page, SCENES[1])
        const sandbox = sandboxOf(page)
        const img = sandbox.locator('.origam-img img').first()
        await expect(img).toHaveAttribute('loading', 'eager', { timeout: 12000 })
    })
})

test.describe('OrigamImg — Events', () => {
    test.setTimeout(30000)

    test('Events - loadstart: the loadstart event fires as soon as loading begins', async ({ page }) => {
        await openBench(page, SCENES[3])

        await expect(benchEvents(page).first()).toBeVisible({ timeout: 12000 })
    })

    test('Events - error: an unreachable host fires the error event', async ({ page }) => {
        await openBench(page, SCENES[4])

        await expect(benchEvents(page).first()).toBeVisible({ timeout: 12000 })
    })
})

test.describe('OrigamImg — Slots', () => {
    test.setTimeout(30000)

    // #690 — this test used to navigate and assert `toBeVisible('Loading...')`
    // against the REAL picsum.photos request, i.e. it borrowed its LOADING
    // window from a CDN. Its verdict was decided by network weather, and all
    // three possible outcomes have now been observed on unchanged code:
    //
    //   - file header (2026-09-08): the request never completed at all inside
    //     Chromium → placeholder stayed forever → green;
    //   - ticket #690 (2026-09-13): the image resolved before Playwright's
    //     first poll → 3/3 RED;
    //   - 2026-09-16 (this branch, pre-fix): 3/3 GREEN again.
    //
    // Measured here on the pre-fix code, 5 runs: the root becomes visible at
    // ~510-530 ms and the placeholder is withdrawn at ~676-747 ms. The entire
    // window in which the old assertion could succeed was 160-230 ms wide, and
    // nothing in the test controlled either end of it.
    //
    // This is NOT the same defect as #750 and does not take the same fix. #750
    // sampled a real state at the wrong instant, so the cure was to wait on the
    // state instead of on a clock. Here the state itself is manufactured by a
    // third party: waiting harder cannot help, because on a fast response the
    // LOADING state may be over before the first poll — and, symmetrically,
    // when the request hangs the old test passed without the component ever
    // having to withdraw the placeholder. So the fix is to OWN the latency:
    // `page.route` suspends the image transfer until this test releases it.
    //
    // That also turns a one-directional assertion into a two-directional one.
    // The old test could only ever observe "placeholder present"; a component
    // that never removed it would have passed. Both edges are asserted now.
    test('Slots - Placeholder: the placeholder is mounted while the image is unresolved, and withdrawn once it resolves', async ({ page }) => {
        let releaseImage: () => void = () => {}
        const imageHeld = new Promise<void>((resolve) => { releaseImage = resolve })
        let routeReached = false

        await page.route(PLACEHOLDER_IMAGE_GLOB, async (route) => {
            routeReached = true
            await imageHeld
            await route.fulfill({ status: 200, contentType: 'image/png', body: PNG_1X1 })
        })

        await openBench(page, SCENES[5])
        const sandbox = sandboxOf(page)

        // Harness check FIRST — prove the test really controls the transfer it
        // claims to control. Without it, a green run below could simply mean
        // the glob never matched and we are back to timing a CDN.
        await expect
            .poll(() => routeReached, { timeout: 12000 })
            .toBe(true)

        const placeholder = sandbox.getByText('Loading...')
        const realImg = sandbox.locator('.origam-img img').first()

        // 1. UNRESOLVED — nothing has released the transfer, so the component
        //    is genuinely in its LOADING state, not merely observed early.
        await expect(placeholder).toBeVisible({ timeout: 12000 })
        await expect(realImg).toHaveJSProperty('complete', false)

        // 2. RESOLVED — the placeholder must be withdrawn. This edge was
        //    completely untested before, and is the one a real regression
        //    (a placeholder that never goes away) would trip.
        releaseImage()
        await expect(placeholder).toBeHidden({ timeout: 12000 })
        await expect(realImg).toHaveJSProperty('complete', true)
    })

    test('Slots - Default: overlay content renders on top of the image', async ({ page }) => {
        await openBench(page, SCENES[6])
        const sandbox = sandboxOf(page)
        await expect(sandbox.getByText('Caption overlay')).toBeVisible({ timeout: 12000 })
    })

    test('Slots - Error: custom error content replaces the broken image', async ({ page }) => {
        await openBench(page, SCENES[7])
        const sandbox = sandboxOf(page)
        await expect(sandbox.getByText('Failed to load image')).toBeVisible({ timeout: 12000 })
        // The real <img> stays hidden (v-show, never `isLoaded`) once errored —
        // it may still exist as a DOM node, so assert on visibility, not count.
        const realImg = sandbox.locator('.origam-img img')
        if (await realImg.count() > 0) {
            await expect(realImg.first()).toBeHidden()
        }
    })
})

test.describe('OrigamImg — Props', () => {
    test.setTimeout(30000)

    test('Prop — src & alt: both forward onto the rendered <img> attribute set', async ({ page }) => {
        await openBench(page, SCENES[8])
        const sandbox = sandboxOf(page)
        const img = sandbox.locator('.origam-img img').first()
        await expect(img).toHaveAttribute('alt', 'Demo image', { timeout: 12000 })
        await expect(img).toHaveAttribute('src', /origam-img-basic/)
    })

    test('Prop — cover & position: cover toggles object-fit (computed style resolves regardless of load state)', async ({ page }) => {
        await openBench(page, SCENES[9])
        const sandbox = sandboxOf(page)
        const img = sandbox.locator('.origam-img img').first()
        await expect(img).toHaveCount(1, { timeout: 12000 })

        // init-state sets cover: false — object-fit must NOT be "cover".
        const fitBefore = await img.evaluate(el => getComputedStyle(el).objectFit)
        expect(fitBefore).not.toBe('cover')

        await setProps(page, 'img', { cover: true })
        await expect.poll(() => img.evaluate(el => getComputedStyle(el).objectFit)).toBe('cover')
    })

    test('Prop — rounded: applies a real border-radius on the root', async ({ page }) => {
        await openBench(page, SCENES[10])
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-img').first()
        await expect(root).toBeVisible({ timeout: 12000 })

        const before = await root.evaluate(el => getComputedStyle(el).borderRadius)

        await setProps(page, 'img', { rounded: 'large' })

        await expect.poll(() => root.evaluate(el => getComputedStyle(el).borderRadius)).not.toBe(before)
    })

    // #684 — TDD red-first proof: the control is mutated AFTER mount, not
    // merely read at its init-state value. Against the pre-fix `pick()`
    // snapshot the ratio stays at 16/9 forever; against the `computed()` fix
    // it must track the new one.
    //
    // #709 — measured on the ROOT's rendered box instead of the sizer's
    // padding. Same defect being locked, but through the geometry the user
    // sees rather than through an intermediate that could be right while the
    // box stayed wrong.
    test('Prop — aspectRatio: reacts to a post-mount change (#684)', async ({ page }) => {
        await openBench(page, SCENES[11])
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-img').first()
        await expect(root).toBeVisible({ timeout: 12000 })

        const shape = () => root.evaluate((el) => {
            const r = el.getBoundingClientRect()

            return r.width ? Math.round(r.height / r.width * 1000) / 1000 : 0
        })

        expect(await shape()).toBeCloseTo(9 / 16, 2) // the init-state value

        await setProps(page, 'img', { aspectRatio: 1 })
        await expect.poll(shape).toBeCloseTo(1, 2)
    })

    // #684 — same defect family, two more of the eleven props the frozen
    // `pick()` covered (`height`/`minWidth`). Proves the fix isn't narrowly
    // scoped to `aspectRatio` alone.
    //
    // ⛔ Deliberately NOT `width` here. Measured against `HEAD~1`: `width`
    // ALSO reacts on the pre-fix code, because `OrigamImg`'s OWN `imgStyles`
    // computed (line ~400) independently re-derives
    // `{'width': convertToUnit(...)}` from `props.width` and merges it onto
    // the SAME `.origam-responsive` root via `:style="imgStyles"` — a
    // second, already-reactive channel for that one property, parallel to
    // (and masking) the frozen `responsiveProps.width`. Same story for
    // `class`/`style`: `imgClasses`/`imgStyles` already fold in
    // `props.class` / `props.style` reactively. So of the 11 props in the
    // pick() list, only 8 (aspectRatio, contentClass, inline, height,
    // maxHeight, maxWidth, minHeight, minWidth) had NO parallel reactive
    // path and were genuinely, fully dead pre-fix — `inline` has since been
    // removed from that list by #703, leaving 7 — `class`/`style`/`width`
    // were partially masked. A `width` assertion here would pass on BOTH
    // the broken and the fixed code, which root CLAUDE.md calls out
    // explicitly as a test that "proves nothing" — so it is excluded as a
    // discriminator and reported separately instead.
    test('Prop — height/minWidth: react to a post-mount change (#684)', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-responsive').first()
        await expect(root).toBeVisible({ timeout: 12000 })

        const heightBefore = await root.evaluate(el => (el as HTMLElement).style.height)
        const minWidthBefore = await root.evaluate(el => (el as HTMLElement).style.minWidth)
        expect(heightBefore).toBe('')
        expect(minWidthBefore).toBe('')

        await setProps(page, 'img', { height: '150', minWidth: '300' })

        await expect.poll(() => root.evaluate(el => (el as HTMLElement).style.height)).toBe('150px')
        await expect.poll(() => root.evaluate(el => (el as HTMLElement).style.minWidth)).toBe('300px')
    })

    test('Prop — lazySrc: a second <img> pointing at the blur-preview URL is mounted alongside the real one', async ({ page }) => {
        // The preview <img> exists only while the real one is unresolved: hold the real transfer (as `Slots - Placeholder`
        // does) instead of racing the CDN, which Histoire's slower frame used to lose in the test's favour.
        let releaseImage: () => void = () => {}
        const imageHeld = new Promise<void>((resolve) => { releaseImage = resolve })
        await page.route('**/picsum.photos/seed/origam-img-lazy/1600/900*', async (route) => {
            await imageHeld
            await route.fulfill({ status: 200, contentType: 'image/png', body: PNG_1X1 })
        })
        await openBench(page, SCENES[12])
        const sandbox = sandboxOf(page)
        const pictures = sandbox.locator('.origam-img img')
        await expect(pictures).toHaveCount(2, { timeout: 12000 })

        const srcs = await pictures.evaluateAll(imgs => imgs.map(i => (i as HTMLImageElement).src))
        expect(srcs.some(s => s.includes('origam-img-lazy'))).toBe(true)
        releaseImage()
    })

    test('Prop — gradient: an overlay gradient layer is painted on top of the image', async ({ page }) => {
        await openBench(page, SCENES[13])
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-img').first()
        await expect(root).toBeVisible({ timeout: 12000 })

        // The gradient value passed by the story must show up in SOME
        // descendant's background-image (the exact selector is an
        // implementation detail; the presence of a real gradient is not).
        const hasGradient = await root.evaluate(el => {
            const all = [el, ...Array.from(el.querySelectorAll('*'))]
            return all.some(node => getComputedStyle(node).backgroundImage.includes('gradient'))
        })
        expect(hasGradient).toBe(true)
    })
})

/**
 * #1182 — `tag` on OrigamImg/OrigamResponsive and a real, visible `<img>`.
 *
 * The Variant renders `<p>Before <origam-img tag="span"/> after.</p>`. The
 * image bytes are served by `page.route` (never the live CDN — see the
 * NETWORK DEPENDENCE note at the top of this file).
 *
 * Re-parsing `outerHTML` through `innerHTML` is the load-bearing assertion:
 * it is what the browser does with server HTML, and it is where a `<div>`
 * inside a `<p>` made the parser close the paragraph early.
 */
test.describe('OrigamImg — Prop — tag (index 14)', () => {
    test.setTimeout(30000)

    test('span root: stays inside the <p>, survives an HTML re-parse, <img> is visible', async ({ page }) => {
        await page.route('**/picsum.photos/seed/origam-img-tag/**', (route) =>
            route.fulfill({ status: 200, contentType: 'image/png', body: PNG_1X1 }))
        await openBench(page, SCENES[14])
        const sandbox = sandboxOf(page)
        const paragraph = sandbox.locator('[data-cy="img-tag-paragraph"]')

        await expect(paragraph.locator('span.origam-img')).toHaveCount(1, { timeout: 15000 })
        expect(await paragraph.evaluate((el) => el.querySelectorAll('div').length)).toBe(0)

        const reparsed = await paragraph.evaluate((el) => {
            const host = document.createElement('div')

            host.innerHTML = el.outerHTML

            const p = host.querySelector('p')

            return {
                paragraphs: host.querySelectorAll('p').length,
                spanInsideP: !!p?.querySelector('span.origam-img'),
                imgInsideP: !!p?.querySelector('span.origam-img img')
            }
        })

        expect(reparsed).toEqual({ paragraphs: 1, spanInsideP: true, imgInsideP: true })

        const img = paragraph.locator('img').first()

        await expect(img).toBeVisible({ timeout: 12000 })
        await expect(img).toHaveAttribute('src', /origam-img-tag/)
    })
})

test.describe('OrigamImg — Default (playground, index 15)', () => {
    test.setTimeout(30000)

    test('renders with the playground defaults', async ({ page }) => {
        await openBench(page, SCENES[15])
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-img img').first()).toHaveCount(1, { timeout: 15000 })
    })
})

// #1861 / #1864 — before hydration / without JavaScript.
const LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 610 126"><rect width="610" height="126" fill="red"/></svg>'

test.describe('OrigamImg — sans JavaScript (#1861)', () => {
    test.setTimeout(30000)

    test('sans aspect-ratio, la boite garde la hauteur intrinseque de l\'image avec JS desactive', async ({ browser, baseURL }) => {
        const withJs = await browser.newPage({ baseURL })

        await withJs.route('**/logo.svg', (route) => route.fulfill({ status: 200, contentType: 'image/svg+xml', body: LOGO_SVG }))
        await openBench(withJs, img({ src: '/logo.svg', alt: 'Logo', eager: true, style: 'width: 300px;' }))
        await expect(withJs.locator('.origam-img img')).toHaveCount(1, { timeout: 15000 })

        // The page as the server serves it: same compiled CSS, same markup, `--booting`, and no ratio
        // (the viewport-ratio fallback of useAspectRatio is client-only, so it is stripped from the head rules too).
        const served = await withJs.evaluate(() => {
            const root = document.querySelector('.origam-img') as HTMLElement
            const clone = root.cloneNode(true) as HTMLElement

            clone.classList.add('origam-img--booting')
            clone.style.removeProperty('aspect-ratio')
            clone.querySelectorAll('img').forEach((el) => el.removeAttribute('style'))

            return { head: document.head.innerHTML.replace(/<script[\s\S]*?<\/script>/g, '').replace(/aspect-ratio:[^;}]*;?/g, ''), body: clone.outerHTML }
        })
        await withJs.close()

        const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
        const page = await context.newPage()

        await page.route('**/logo.svg', (route) => route.fulfill({ status: 200, contentType: 'image/svg+xml', body: LOGO_SVG }))
        await page.route('**/__nojs__', (route) => route.fulfill({
            status: 200,
            contentType: 'text/html',
            body: `<!doctype html><html data-theme="light"><head>${served.head}</head><body>${served.body}</body></html>`
        }))
        await page.goto('/__nojs__')
        await expect.poll(() => page.evaluate(() => (document.querySelector('img') as HTMLImageElement).complete)).toBe(true)

        const box = await page.evaluate(() => (document.querySelector('.origam-img') as HTMLElement).getBoundingClientRect().toJSON())

        expect(box.width).toBeCloseTo(300, 0)
        expect(box.height).toBeCloseTo(300 * 126 / 610, 0)
        await context.close()
    })
})

// #1873 — once JS has booted, no ratio must still mean the natural size (no viewport-derived ratio).
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 })
const chunk = (type: string, data: Buffer) => {
    const body = Buffer.concat([Buffer.from(type), data])
    let crc = 0xffffffff
    for (const byte of body) crc = crcTable[(crc ^ byte) & 0xff]! ^ (crc >>> 8)
    const out = Buffer.alloc(body.length + 8)
    out.writeUInt32BE(data.length, 0)
    body.copy(out, 4)
    out.writeUInt32BE((crc ^ 0xffffffff) >>> 0, body.length + 4)
    return out
}
const pngOf = (w: number, h: number) => {
    const ihdr = Buffer.alloc(13)
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2
    const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3, 200)])
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(Array(h).fill(row)))), chunk('IEND', Buffer.alloc(0))])
}

test.describe('OrigamImg — taille naturelle apres le boot (#1873)', () => {
    test.setTimeout(30000)

    const cases: Array<[string, string, Record<string, unknown>, number]> = [
        ['SVG', '/logo.svg', { style: 'width: 300px;' }, 300 * 126 / 610],
        ['PNG raster', '/photo.png', { style: 'width: 300px;' }, 150],
        ['src objet sans aspectRatio', '/logo.svg', { style: 'width: 300px;', objectSrc: true }, 300 * 126 / 610]
    ]

    for (const [label, url, extra, expected] of cases) {
        test(`${label} : la hauteur du conteneur reste la hauteur naturelle apres le boot`, async ({ page }) => {
            await page.setViewportSize({ width: 1280, height: 500 })
            await page.route('**/logo.svg', (route) => route.fulfill({ status: 200, contentType: 'image/svg+xml', body: LOGO_SVG }))
            await page.route('**/photo.png', (route) => route.fulfill({ status: 200, contentType: 'image/png', body: pngOf(600, 300) }))

            const { objectSrc, ...rest } = extra
            await openBench(page, img({ src: objectSrc ? { src: url } : url, alt: 'Logo', eager: true, ...rest }))
            await expect(page.locator('.origam-img img')).toHaveCount(1, { timeout: 15000 })
            await expect.poll(() => page.evaluate(() => (document.querySelector('.origam-img img') as HTMLImageElement).complete)).toBe(true)
            await expect(page.locator('.origam-img')).not.toHaveClass(/origam-img--booting/, { timeout: 15000 })

            const box = await page.locator('.origam-img').first().boundingBox()

            expect(box!.width).toBeCloseTo(300, 0)
            expect(box!.height).toBeCloseTo(expected, 0)
            await expect(page.locator('.origam-img').first()).toHaveCSS('aspect-ratio', 'auto')
        })
    }

    test('un ratio en fraction (16/9) reste applique', async ({ page }) => {
        await page.route('**/logo.svg', (route) => route.fulfill({ status: 200, contentType: 'image/svg+xml', body: LOGO_SVG }))
        await openBench(page, img({ src: '/logo.svg', alt: 'Logo', eager: true, aspectRatio: '16/9', style: 'width: 320px;' }))
        await expect(page.locator('.origam-img img')).toHaveCount(1, { timeout: 15000 })
        await expect.poll(async () => (await page.locator('.origam-img').first().boundingBox())!.height).toBeCloseTo(180, 0)
    })
})

test.describe('OrigamImg — hauteur explicite (#1891)', () => {
    test.setTimeout(30000)

    test('cover remplit une boite de hauteur explicite, sans ratio', async ({ page }) => {
        await page.route('**/photo.png', (route) => route.fulfill({ status: 200, contentType: 'image/png', body: pngOf(400, 300) }))
        await openBench(page, img({ src: '/photo.png', alt: 'Photo', eager: true, cover: true, width: '357px', height: '280px' }))
        await expect(page.locator('.origam-img img')).toHaveCount(1, { timeout: 15000 })
        await expect.poll(() => page.evaluate(() => (document.querySelector('.origam-img img') as HTMLImageElement).complete)).toBe(true)
        await expect(page.locator('.origam-img')).not.toHaveClass(/origam-img--booting/, { timeout: 15000 })

        const root = await page.locator('.origam-img').first().boundingBox()
        const pic = await page.locator('.origam-img img').first().boundingBox()

        expect(root!.height).toBeCloseTo(280, 0)
        expect(pic!.height).toBeCloseTo(280, 0)
        expect(pic!.width).toBeCloseTo(357, 0)
    })

    for (const fit of ['cover', 'contain'] as const) {
        test(`${fit}, width/height 100% dans un parent 357x280 : l'image tient la boite`, async ({ page }) => {
            await page.route('**/photo.png', (route) => route.fulfill({ status: 200, contentType: 'image/png', body: pngOf(400, 300) }))
            await openBench(page, h('div', { id: 'box', style: 'width: 357px; height: 280px;' }, [
                img({ src: '/photo.png', alt: 'Photo', eager: true, [fit]: true, width: '100%', height: '100%' })
            ]))
            await expect(page.locator('.origam-img img')).toHaveCount(1, { timeout: 15000 })
            await expect.poll(() => page.evaluate(() => (document.querySelector('.origam-img img') as HTMLImageElement).complete)).toBe(true)
            await expect(page.locator('.origam-img')).not.toHaveClass(/origam-img--booting/, { timeout: 15000 })

            const box = await page.locator('#box').boundingBox()
            const pic = await page.locator('.origam-img img').first().boundingBox()

            expect(box!.height).toBeCloseTo(280, 0)
            expect(pic!.height).toBeCloseTo(280, 0)
            expect(pic!.width).toBeCloseTo(357, 0)
            expect(pic!.x).toBeCloseTo(box!.x, 0)
            expect(pic!.y).toBeCloseTo(box!.y, 0)
        })
    }
})

test.describe('OrigamImg — fetchpriority (#1864)', () => {
    test.setTimeout(30000)

    test('fetchpriority arrive sur l\'<img>, pas sur la racine, et suit setProps', async ({ page }) => {
        await page.route('**/logo.svg', (route) => route.fulfill({ status: 200, contentType: 'image/svg+xml', body: LOGO_SVG }))
        await openBench(page, img({ src: '/logo.svg', alt: 'Logo', eager: true, fetchpriority: 'high', aspectRatio: 2 }))

        const root = page.locator('.origam-img').first()
        const picture = root.locator('img').first()

        await expect(picture).toHaveAttribute('fetchpriority', 'high')
        await expect(root).not.toHaveAttribute('fetchpriority', /.*/)

        await setProps(page, 'img', { fetchpriority: 'low' })
        await expect(picture).toHaveAttribute('fetchpriority', 'low')
    })
})
