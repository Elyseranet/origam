import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #709 — `OrigamResponsive` used alone does not hold the height of its own ratio.
 *
 * MECHANISM (measured, not inferred — see the A/B in the PR body)
 * `useAspectRatio` used to emit two literal styles that are exactly opposite:
 *
 *     aspectStyles  -> `padding-block-end: ${p}%`   on `__sizer`
 *     contentStyles -> `margin-block-start: -${p}%` on `__content`
 *
 * `.origam-responsive` is `display:flex; flex-direction:column`, so the root height
 * resolves to `sizer(p) + margin(-p) + content = content`: the sizer's contribution
 * is cancelled by the pull-back margin that overlays the content on it (#454). It
 * only bites when the DEFAULT slot is filled — which is why `OrigamImg` (variants in
 * `#additional`) looked healthy.
 *
 * THE FIX — `aspect-ratio` on the root (CSS-first). The sizer and the pull-back
 * margin both disappear, so there is nothing left to cancel.
 *
 * WHAT THIS SPEC PINS
 *  - correctness   : Responsive alone holds `height == width / ratio`
 *  - non-regression: Img and CarouselItem keep the boxes they already had
 *  - positive control: every ratio assertion is paired with a ratio CHANGE that must
 *    move the measured height — a geometry test that never sees the number move is
 *    not evidence the harness can actuate the prop at all.
 *
 * Migrated from `e2e/responsive-aspect-ratio.spec.ts` (#1727, L7b). The Histoire file
 * picked Variants by index in the built `histoire.json`; here each is a scene copied
 * from the story, and the `Aspect Ratio` / `Height` / `Width` controls are `setProps`
 * on the mounted instance.
 */

/** Sub-pixel tolerance: layout resolves 480 / (16/9) to 270, 200 / (16/9) to 112.5. */
interface IBox {
    width: number
    height: number
}

const boxOf = (locator: Locator): Promise<IBox> => locator.evaluate((el) => {
    const r = el.getBoundingClientRect()

    return { width: r.width, height: r.height }
})

/** Logs a measured box so the BEFORE/AFTER table in the PR is a transcript of a real run. */
function report (label: string, box: IBox, extra = ''): void {
    console.log(`[#709] ${label.padEnd(52)} ${box.width.toFixed(2)} x ${box.height.toFixed(2)} ${extra}`)
}

async function responsiveRoot (page: Page, nth = 0): Promise<Locator> {
    const root = page.locator('.origam-responsive').nth(nth)

    await expect(root).toBeVisible()

    return root
}

const FILL = 'width: 100%; height: 100%; background: #ececec; display: flex; align-items: center; justify-content: center'

const responsiveDefault = () => instance('OrigamResponsive', { aspectRatio: '16/9', maxWidth: 480 }, {
    id: 'responsive',
    children: { default: [instance('html:div', { style: FILL }, { id: 'fill', slotContent: 'playground' })] }
})

test.describe('#709 — OrigamResponsive holds its own ratio', () => {
    test('Prop — aspectRatio: two fixed ratios, no explicit height', async ({ page }) => {
        // Two instances side by side, `max-width: 200`, one at 16/9 and one at 4/3, each
        // with a filled DEFAULT slot. No explicit height anywhere — the ratio is the only
        // thing that can set one.
        await openBench(page, instance('html:div', { style: 'display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-start' }, {
            id: 'row',
            children: {
                default: [
                    instance('OrigamResponsive', { aspectRatio: '16/9', maxWidth: 200 }, {
                        id: 'wide', children: { default: [instance('html:div', { style: FILL }, { id: 'wide-fill', slotContent: '16/9' })] }
                    }),
                    instance('OrigamResponsive', { aspectRatio: '4/3', maxWidth: 200 }, {
                        id: 'classic', children: { default: [instance('html:div', { style: FILL }, { id: 'classic-fill', slotContent: '4/3' })] }
                    })
                ]
            }
        }))

        const wideBox = await boxOf(await responsiveRoot(page, 0))
        const classicBox = await boxOf(await responsiveRoot(page, 1))

        const wideAspect = wideBox.width / wideBox.height
        const classicAspect = classicBox.width / classicBox.height

        report('Responsive 16/9 (max-width 200, default slot)', wideBox, `aspect=${wideAspect.toFixed(3)}`)
        report('Responsive 4/3  (max-width 200, default slot)', classicBox, `aspect=${classicAspect.toFixed(3)}`)

        // POSITIVE CONTROL — the two instances differ only by their ratio, so the two
        // rendered SHAPES must differ. Compared on the aspect rather than the raw height:
        // in a `display: flex` row `width: auto` makes each box content-sized, so both are
        // small and their absolute heights are within a pixel even when the ratio works.
        expect(
            Math.abs(wideAspect - classicAspect),
            'positive control: 16/9 and 4/3 must not render the same shape'
        ).toBeGreaterThan(0.3)

        expect(wideAspect).toBeCloseTo(16 / 9, 1)
        expect(classicAspect).toBeCloseTo(4 / 3, 1)
    })

    test('Design: the ratio drives the height, and changing it moves the height', async ({ page }) => {
        await openBench(page, responsiveDefault())
        const root = await responsiveRoot(page)

        const initial = await boxOf(root)

        report('Responsive Design 16/9 (max-width 480)', initial)
        expect(initial.height).toBeCloseTo(initial.width / (16 / 9), 0)

        // POSITIVE CONTROL — swap the ratio and watch the box follow. The value is
        // `1/1` (the Responsive story's own option `1/1 (square)`).
        await setProps(page, 'responsive', { aspectRatio: '1/1' })
        await expect
            .poll(async () => Math.round((await boxOf(root)).height), { timeout: 8000 })
            .toBe(Math.round(initial.width))

        const square = await boxOf(root)

        report('Responsive Design 1/1  (max-width 480)', square)
        expect(square.height).toBeCloseTo(square.width, 0)
    })

    /**
     * ⚠️ BEHAVIOUR CHANGE, measured — escalated in the PR, NOT silently absorbed.
     *
     * An explicit `height` still wins on the HEIGHT axis, before and after. What changed
     * is the WIDTH that comes with it:
     *
     *   | state                          | before      | after        |
     *   |---|---|---|
     *   | aspectRatio 16/9, maxWidth 480 | 480 x  23   | 480 x 270    |
     *   | + height 120px                 | 480 x 120   | 213.33 x 120 |
     *   | + height 120px + width 400px   | (untested)  | 400 x 120    |
     *
     * With `width: auto` and a DEFINITE height, the native property resolves the width
     * from the ratio (120 x 16/9 = 213.33) instead of stretching to the containing block.
     * An explicit `width` restores the old geometry exactly. This test pins the MEASURED
     * behaviour so it cannot drift again unnoticed while the arbitration is pending.
     */
    test('an explicit height still wins on the height axis', async ({ page }) => {
        await openBench(page, responsiveDefault())
        const root = await responsiveRoot(page)

        await setProps(page, 'responsive', { height: '120px' })
        await expect
            .poll(async () => Math.round((await boxOf(root)).height), { timeout: 8000 })
            .toBe(120)

        const withHeight = await boxOf(root)

        report('Responsive Default + height:120px', withHeight, '(width now follows the ratio)')
        expect(withHeight.width).toBeCloseTo(120 * (16 / 9), 0)

        // An explicit width takes the inline axis back, restoring the pre-migration
        // geometry for any consumer that needs it.
        await setProps(page, 'responsive', { width: '400px' })
        await expect
            .poll(async () => Math.round((await boxOf(root)).width), { timeout: 8000 })
            .toBe(400)

        report('Responsive Default + height:120px + width:400px', await boxOf(root), '(explicit width wins)')
    })
})

test.describe('#709 — non-regression: OrigamImg keeps its box', () => {
    test('Prop — aspectRatio: 480-wide host, ratio drives the height', async ({ page }) => {
        // `style="max-width: 480px"`, aspectRatio 16/9, and NO default slot. This is the case
        // that already worked before the migration (480 x 270): it must still measure that after.
        await openBench(page, instance('OrigamImg', {
            alt: 'Aspect ratio demo', aspectRatio: 16 / 9, cover: true, src: 'https://picsum.photos/seed/origam-img-ar/640/360', style: 'max-width: 480px'
        }, { id: 'img' }))
        const root = page.locator('.origam-img').first()

        await expect(root).toBeVisible()

        const initial = await boxOf(root)

        report('Img Prop-aspectRatio 16/9 (max-width 480)', initial)
        expect(initial.height).toBeCloseTo(initial.width / (16 / 9), 0)

        // POSITIVE CONTROL — drive the prop and require movement.
        await setProps(page, 'img', { aspectRatio: 1 })
        await expect
            .poll(async () => Math.round((await boxOf(root)).height), { timeout: 8000 })
            .toBe(Math.round(initial.width))

        report('Img Prop-aspectRatio 1/1  (max-width 480)', await boxOf(root))
    })

    test('Design: the root box is unchanged by the migration', async ({ page }) => {
        await openBench(page, instance('OrigamImg', {
            src: 'https://picsum.photos/seed/origam-img-design/640/360', alt: 'Design demo', aspectRatio: 16 / 9, cover: true, style: 'max-width: 480px'
        }, { id: 'img' }))
        const root = page.locator('.origam-img').first()

        await expect(root).toBeVisible()

        const box = await boxOf(root)

        report('Img Design (story defaults)', box)
        expect(box.height).toBeCloseTo(box.width / (16 / 9), 0)
    })
})

test.describe('#709 — non-regression: OrigamCarouselItem keeps its box', () => {
    test('Design: the carousel still imposes its own height on the item', async ({ page }) => {
        // MEASURED BASELINE, not a guessed one. The story wraps the carousel in a `height: 300px`
        // host, but `OrigamCarousel` defaults its own `height` prop to 500 and pushes
        // `height: 100% !important` onto the item, so the item measures 500 high on `develop` —
        // the 300px host is overridden by the carousel itself. The 600px width is the host's `max-width` (Histoire's
        // sandbox padding made it 596 there; the bench page has none). Pre-existing and OUT OF SCOPE for
        // #709; this test pins it so the ratio migration cannot silently move it.
        await openBench(page, instance('html:div', { style: 'max-width: 600px; margin: 24px auto; height: 300px' }, {
            id: 'host',
            children: {
                default: [instance('OrigamCarousel', { modelValue: 0 }, {
                    id: 'carousel',
                    children: {
                        default: [
                            instance('OrigamCarouselItem', { src: 'https://picsum.photos/seed/alpha/600/300', alt: 'Design slide', cover: true, position: 'center' }, { id: 'item-1' }),
                            instance('OrigamCarouselItem', { src: 'https://picsum.photos/seed/beta/600/300', alt: 'Second slide' }, { id: 'item-2' })
                        ]
                    }
                })]
            }
        }))
        const item = page.locator('.origam-carousel-item').first()

        await expect(item).toBeVisible()

        const box = await boxOf(item)

        report('CarouselItem Design (carousel height prop = 500)', box)
        expect(box.height).toBeCloseTo(500, 0)
        expect(box.width).toBeCloseTo(600, 0)
    })
})
