import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'
import { loadScenes } from './_support/scenes'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * #709 — `OrigamResponsive` used alone does not hold the height of its own
 * ratio.
 *
 * Migrated from `e2e/responsive-aspect-ratio.spec.ts` (Histoire, #1727 L7a) and
 * EXTENDED with a catalogue sweep (see the last describe block).
 *
 * MECHANISM (measured, not inferred — see the A/B in the PR body)
 * ---------------------------------------------------------------
 * `useAspectRatio` used to emit two literal styles that are exactly
 * opposite:
 *
 *     aspectStyles  -> `padding-block-end: ${p}%`   on `__sizer`
 *     contentStyles -> `margin-block-start: -${p}%` on `__content`
 *
 * `.origam-responsive` is `display:flex; flex-direction:column`, so the root
 * height resolves to `sizer(p) + margin(-p) + content = content`. The sizer's
 * entire contribution is cancelled by the pull-back margin that overlays the
 * content on top of it (#454).
 *
 * The cancellation only bites when the DEFAULT slot is filled — `__content`
 * is `v-if="slots.default"`. That is precisely why `OrigamImg` looked healthy:
 * its variants render into `#additional`, never `#default`, so no negative
 * margin was ever emitted and the sizer's height survived.
 *
 * THE FIX — `aspect-ratio` on the root (CLAUDE.md "CSS-first"). The sizer and
 * the pull-back margin both disappear, so there is nothing left to cancel.
 *
 * WHAT THIS SPEC PINS
 * -------------------
 *  - correctness  : Responsive alone holds `height == width / ratio`
 *  - non-regression: Img and CarouselItem keep the boxes they already had
 *  - positive control: every ratio assertion is paired with a ratio CHANGE
 *    that must move the measured height (here `setProps` on the mounted
 *    instance, what the Histoire `Hst*` control did).
 *  - catalogue sweep: EVERY catalogued component that declares an `aspectRatio`
 *    prop (other than the Chart family and CarouselItem, both reasoned below) holds
 *    its ratio — a component that gains the prop is covered without anyone
 *    remembering to add it.
 */
const scene = loadScenes('responsive-aspect-ratio')

/** Sub-pixel tolerance: layout resolves 480 / (16/9) to 270, 200 / (16/9) to 112.5. */
const TOL = 1.5

interface IBox {
    width: number
    height: number
}

async function boxOf (locator: Locator): Promise<IBox> {
    return locator.evaluate((el) => {
        const r = el.getBoundingClientRect()

        return { width: r.width, height: r.height }
    })
}

/** Logs a measured box so the BEFORE/AFTER table in the PR is a transcript of a real run. */
function report (label: string, box: IBox, extra = ''): void {
    console.log(`[#709] ${label.padEnd(52)} ${box.width.toFixed(2)} x ${box.height.toFixed(2)} ${extra}`)
}

async function firstResponsiveRoot (page: Page, nth = 0): Promise<Locator> {
    const root = page.locator('.origam-responsive').nth(nth)

    await expect(root).toBeVisible({ timeout: 12000 })

    return root
}

test.describe('#709 — OrigamResponsive holds its own ratio', () => {
    test.setTimeout(45000)

    test('Prop — aspectRatio: two fixed ratios, no explicit height', async ({ page }) => {
        // Two instances side by side, `max-width: 200`, one at 16/9 and one at 4/3, each with a
        // filled DEFAULT slot. No explicit height anywhere — the ratio is the only thing that can set one.
        await openBench(page, scene('OrigamResponsive::4'), true)

        const wide = await firstResponsiveRoot(page, 0)
        const classic = await firstResponsiveRoot(page, 1)

        const wideBox = await boxOf(wide)
        const classicBox = await boxOf(classic)

        const wideAspect = wideBox.width / wideBox.height
        const classicAspect = classicBox.width / classicBox.height

        report('Responsive 16/9 (max-width 200, default slot)', wideBox, `aspect=${wideAspect.toFixed(3)}`)
        report('Responsive 4/3  (max-width 200, default slot)', classicBox, `aspect=${classicAspect.toFixed(3)}`)

        // POSITIVE CONTROL — the two instances differ only by their ratio, so the two rendered SHAPES must
        // differ. Compared on the aspect rather than on the raw height: both boxes are content-sized in a
        // `display: flex` row, so their absolute heights are within a pixel of each other even when the
        // ratio works perfectly.
        expect(
            Math.abs(wideAspect - classicAspect),
            'positive control: 16/9 and 4/3 must not render the same shape'
        ).toBeGreaterThan(0.3)

        expect(wideAspect).toBeCloseTo(16 / 9, 1)
        expect(classicAspect).toBeCloseTo(4 / 3, 1)
    })

    test('Design: the ratio drives the height, and changing it moves the height', async ({ page }) => {
        await openBench(page, scene('OrigamResponsive::0'), true)
        const root = await firstResponsiveRoot(page)

        const initial = await boxOf(root)

        report('Responsive Design 16/9 (max-width 480)', initial)
        expect(initial.height).toBeCloseTo(initial.width / (16 / 9), 0)

        // POSITIVE CONTROL — swap the ratio (the story's `1/1 (square)` option is the value '1/1')
        // on the mounted instance and watch the box follow.
        await setProps(page, 'OrigamResponsive-2', { aspectRatio: '1/1' })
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
     * An explicit `height` still wins on the HEIGHT axis, before and after.
     * What changed is the WIDTH that comes with it:
     *
     *   | state                          | before      | after        |
     *   |---|---|---|
     *   | aspectRatio 16/9, maxWidth 480 | 480 x  23   | 480 x 270    |
     *   | + height 120px                 | 480 x 120   | 213.33 x 120 |
     *   | + height 120px + width 400px   | (untested)  | 400 x 120    |
     *
     * With `width: auto` and a DEFINITE height, the native property resolves the width from the
     * ratio (120 x 16/9 = 213.33) instead of stretching to the containing block. An explicit
     * `width` restores the old geometry exactly. This test pins the MEASURED behaviour so it
     * cannot drift again unnoticed while the arbitration is pending.
     */
    test('an explicit height still wins on the height axis', async ({ page }) => {
        await openBench(page, scene('OrigamResponsive::6'), true)
        const root = await firstResponsiveRoot(page)

        await setProps(page, 'OrigamResponsive-2', { height: '120px' })
        await expect
            .poll(async () => Math.round((await boxOf(root)).height), { timeout: 8000 })
            .toBe(120)

        const withHeight = await boxOf(root)

        report('Responsive Default + height:120px', withHeight, '(width now follows the ratio)')
        expect(withHeight.width).toBeCloseTo(120 * (16 / 9), 0)

        // An explicit width takes the inline axis back, restoring the pre-migration geometry.
        await setProps(page, 'OrigamResponsive-2', { width: '400px' })
        await expect
            .poll(async () => Math.round((await boxOf(root)).width), { timeout: 8000 })
            .toBe(400)

        report('Responsive Default + height:120px + width:400px', await boxOf(root), '(explicit width wins)')
    })
})

test.describe('#709 — non-regression: OrigamImg keeps its box', () => {
    test.setTimeout(45000)

    test('Prop — aspectRatio: 480-wide host, ratio drives the height', async ({ page }) => {
        // `max-width: 480px`, aspectRatio 16/9, and NO default slot. This is the case that already
        // worked before the migration (480 x 270) — it must still measure 480 x 270 after.
        await openBench(page, scene('OrigamImg::11'), true)
        const root = page.locator('.origam-img').first()

        await expect(root).toBeVisible({ timeout: 12000 })

        const initial = await boxOf(root)

        report('Img Prop-aspectRatio 16/9 (max-width 480)', initial)
        expect(initial.height).toBeCloseTo(initial.width / (16 / 9), 0)

        // POSITIVE CONTROL — the number control (`Aspect Ratio` = 1) on the mounted instance.
        await setProps(page, 'OrigamImg-1', { aspectRatio: 1 })
        await expect
            .poll(async () => Math.round((await boxOf(root)).height), { timeout: 8000 })
            .toBe(Math.round(initial.width))

        report('Img Prop-aspectRatio 1/1  (max-width 480)', await boxOf(root))
    })

    test('Design: the root box is unchanged by the migration', async ({ page }) => {
        await openBench(page, scene('OrigamImg::0'), true)
        const root = page.locator('.origam-img').first()

        await expect(root).toBeVisible({ timeout: 12000 })

        const box = await boxOf(root)

        report('Img Design (story defaults)', box)
        expect(box.height).toBeCloseTo(box.width / (16 / 9), 0)
    })
})

test.describe('#709 — non-regression: OrigamCarouselItem keeps its box', () => {
    test.setTimeout(45000)

    test('Design: the carousel still imposes its own height on the item', async ({ page }) => {
        // MEASURED BASELINE, not a guessed one. The story wraps the carousel in a `height: 300px` host,
        // but `OrigamCarousel` defaults its own `height` prop to 500 and pushes `height: 100% !important`
        // onto the item (OrigamCarousel.vue), so the item measures 500 high whatever the host — the 300px
        // host is overridden by the carousel itself. Pre-existing and OUT OF SCOPE for #709; pinned so
        // the ratio migration cannot silently move it.
        // Width: 600 here (the host's `max-width`, the item fills it). Histoire measured 596 because its
        // sandbox viewport was narrower than the host; the bench page is wide enough for the full 600.
        await openBench(page, scene('OrigamCarouselItem::0'), true)
        const item = page.locator('.origam-carousel-item').first()

        await expect(item).toBeVisible({ timeout: 12000 })

        const box = await boxOf(item)

        report('CarouselItem Design (carousel height prop = 500)', box)
        expect(box.height).toBeCloseTo(500, 0)
        expect(box.width).toBeCloseTo(600, 0)
    })
})

/**
 * ── Catalogue sweep ───────────────────────────────────────────────────────
 * Every catalogued component that declares an `aspectRatio` prop is mounted at 16/9 in a 480px
 * host and must measure `height == width / ratio`; then the ratio is changed to 1/1 on the
 * mounted instance and the height MUST follow (positive control: a geometry assertion that never
 * sees the number move proves nothing).
 *
 * Not swept, with the reason (measured, not assumed):
 *  - the Chart family (22 components): their `aspectRatio` is a string for the SVG viewBox of a chart
 *    that needs series data to draw — measured by the chart specs, not a CSS box ratio;
 *  - `OrigamCarouselItem`: the parent carousel imposes `height: 100% !important` (the baseline test above).
 */
const HERE = dirname(fileURLToPath(import.meta.url))
const CATALOG_DIR = join(HERE, '..', '..', 'playground', 'src', 'assets', 'catalog')

interface ICatalogEntry {
    name: string
    family: string
    props: { name: string }[]
    slots: { name: string }[]
}

const NOT_SWEPT: Readonly<Record<string, string>> = {
    OrigamCarouselItem: 'the parent carousel imposes its own height (pinned by the baseline test above)'
}

const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const SWEPT = readdirSync(CATALOG_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(CATALOG_DIR, f), 'utf8')) as ICatalogEntry)
    .filter((c) => c.props.some((p) => p.name === 'aspectRatio') && c.family !== 'Chart' && !(c.name in NOT_SWEPT))

function sweepInstance (entry: ICatalogEntry): IPlaygroundInstance {
    const has = (prop: string) => entry.props.some((p) => p.name === prop)
    const props: Record<string, string | number> = { aspectRatio: '16/9' }

    if (has('maxWidth')) props.maxWidth = 480
    if (has('src')) props.src = PIXEL
    if (has('alt')) props.alt = 'ratio sweep'

    // the #709 failure mode needs a FILLED default slot
    const filled = entry.slots.some((s) => s.name === 'default')

    return instance(entry.name, props, filled
        ? { children: { default: [instance('html:div', { style: 'width:100%;height:100%;background:#ececec;' }, { id: 'fill' })] } }
        : {})
}

test.describe('#709 — catalogue sweep: every component declaring `aspectRatio` holds it', () => {
    test.setTimeout(45000)

    test('inventaire — le balayage dérive ses cibles du catalogue (Responsive, Img et Video au minimum)', () => {
        console.log(`[#709] ${SWEPT.length} composants : ${SWEPT.map((c) => c.name).join(', ')}`)
        for (const name of ['OrigamResponsive', 'OrigamImg', 'OrigamVideo']) {
            expect(SWEPT.map((c) => c.name), `${name} ne déclare plus aspectRatio ?`).toContain(name)
        }
    })

    for (const entry of SWEPT) {
        test(`${entry.name} — height == width / ratio, and the height follows a ratio change`, async ({ page }) => {
            await openBench(page, sweepInstance(entry), true)

            const root = page.locator(`[data-playground-instance="${entry.name}"]`).first()

            await expect(root).toBeVisible({ timeout: 12000 })

            const wide = await boxOf(root)

            report(`${entry.name} 16/9`, wide)
            expect(wide.width, `${entry.name}: rendered no box`).toBeGreaterThan(0)
            expect(Math.abs(wide.height - wide.width / (16 / 9)), `${entry.name} 16/9: ${wide.width} x ${wide.height}`).toBeLessThan(TOL)

            await setProps(page, entry.name, { aspectRatio: '1/1' })
            await expect
                .poll(async () => Math.abs((await boxOf(root)).height - (await boxOf(root)).width), { timeout: 8000, message: `${entry.name}: the height did not follow aspectRatio 1/1` })
                .toBeLessThan(TOL)
        })
    }
})
