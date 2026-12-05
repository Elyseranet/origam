import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { CHART_SCENES } from './_support/chart-scenes'
import { benchEvents, instance, openBench } from './_support/bench'

/**
 * #1333 — ONE tab stop per chart (roving tabindex), WCAG 2.1.1 / 2.4.3.
 *
 * Before the fix every point of the 20 charts below was `tabindex="0"`: the
 * keyboard had to cross one stop per point to get past a chart. Now the chart
 * is entered once, the arrows move between points, Home/End jump to the
 * extremities, Enter/Space activate (same emit as a click) and Tab leaves.
 *
 * The probe uses REAL `Tab` presses (never a count of `tabindex` attributes):
 * a focus order is a behaviour, not a markup. The emit is observed in the
 * bench's own emit log (Histoire swapped the instance's `vnode.props` for a
 * recorder through `__vueParentComponent`, a dev-only field the built bench does
 * not carry), so one probe covers all 20 charts.
 *
 * Migrated from `e2e/chart-roving-tabindex.spec.ts` (#1727, L1). Histoire swept the
 * first 40 Variants of each chart story, read from the served `histoire.json`;
 * the bench has no Variant catalogue, so each chart is swept over the scenes of
 * `_support/chart-scenes.ts` (the story fixture, with its `height`), plus the
 * four cartesian `type`s that draw points. Fewer scenes per chart than Variants
 * per story: see the L1 report.
 */

const CHARTS = [
    'boxplot', 'bullet', 'candlestick', 'cartesian', 'heatmap', 'honeycomb', 'map', 'pareto',
    'pictorial', 'polar', 'polarbar', 'pyramid', 'radar', 'sankey', 'sparkline', 'streamgraph',
    'sunburst', 'treemap', 'variwide', 'wordcloud'
]
/** The scenes swept for one chart: its fixture at the story's Default height, and every cartesian type that draws points. */
const scenesOf = (suffix: string) => {
    const base = CHART_SCENES.find((s) => s.suffix === suffix)!
    const extra = suffix === 'cartesian' ? ['column', 'area', 'scatter', 'bar'].map((type) => ({ label: type, props: { ...base.props, type } })) : []

    return [{ label: 'default', props: base.props }, ...extra].map(({ label, props }) =>
        ({ label, scene: instance(base.component, { ...props, height: 400 }, { id: 'c' }) }))
}
const TAB_CAP = 700

// The zoom-reset button is a real, separate control: it keeps its own tab stop.
const POINTS = 'svg [role="button"]:not([data-cy="origam-chart-zoom-reset-btn"])'

const tabStopsInSvg = async (page: Page): Promise<number> => {
    await page.evaluate(() => {
        document.getElementById('__pre')?.remove()
        const pre = document.createElement('button')
        pre.id = '__pre'
        pre.textContent = 'pre'
        document.body.prepend(pre)
        pre.focus()
    })
    // Count the presses that land on a chart point; stop once focus reaches the end of the page
    // (a Variant may render several charts, with other controls between them).
    const onPoint = () => page.evaluate((sel) => !!document.activeElement?.matches(sel), POINTS)
    let stops = 0
    let gap = 0
    for (let presses = 0; presses < TAB_CAP + 60 && gap < 25; presses++) {
        await page.keyboard.press('Tab')
        if (await page.evaluate(() => document.activeElement?.id === '__pre')) break // wrapped around
        if (await onPoint()) {
            stops++
            gap = 0
        } else {
            gap++
        }
    }
    return stops
}

// Navigation is probed on the FIRST chart of the Variant (a "Responsive width" Variant renders several).
const activeIndex = (page: Page) => page.evaluate((sel) => {
    const svg = [...document.querySelectorAll('svg')].find((el) => el.querySelector(sel))!
    const items = [...svg.querySelectorAll(sel)]
    return items.indexOf(document.activeElement as Element)
}, POINTS)

const chartCount = (page: Page) => page.evaluate((sel) => (
    [...document.querySelectorAll('svg')].filter((el) => el.querySelector(sel)).length
), POINTS)

const firstChartPoints = (page: Page) => page.evaluate((sel) => (
    [...document.querySelectorAll('svg')].find((el) => el.querySelector(sel))!.querySelectorAll(sel).length
), POINTS)

const tabbablePoints = (page: Page) => page.evaluate((sel) => (
    [...document.querySelectorAll(sel)].filter((el) => (el as HTMLElement).tabIndex >= 0).length
), POINTS)

for (const suffix of CHARTS) {
    test(`${ suffix } : one tab stop, arrows, Home/End, Enter`, async ({ page }) => {
        test.setTimeout(180_000)
        const report: string[] = []
        void report
        let probed = 0
        for (const variant of scenesOf(suffix).map(({ label, scene }) => ({ id: label, scene }))) {
            await openBench(page, variant.scene)
            if (!(await page.locator('svg').first().waitFor({ timeout: 8_000 }).then(() => true, () => false))) continue
            const points = await page.locator(POINTS).count()
            if (points === 0) continue
            probed++

            // One tab stop PER chart: a Variant may render several charts.
            const charts = await chartCount(page)
            const firstPoints = await firstChartPoints(page)
            const stops = await tabStopsInSvg(page)
            report.push(`${stops}/${points}`)
            console.log(`TABSTOPS ${suffix} ${variant.id} ${stops}/${points}`)
            // 1. One stop for the whole chart.
            expect(stops, `${variant.id}: Tab stops across ${points} points`).toBe(charts)
            expect(await tabbablePoints(page), `${variant.id}: tabbable points`).toBe(charts)

            // Back to the single entry point.
            await page.evaluate(() => (document.getElementById('__pre') as HTMLElement).focus())
            let guard = 0
            while (!(await page.evaluate(() => !!document.activeElement?.closest('svg'))) && guard++ < 40) await page.keyboard.press('Tab')
            const first = await activeIndex(page)
            expect(first, `${variant.id}: entry point is a point`).toBeGreaterThanOrEqual(0)

            if (firstPoints > 1) {
                // 2. ArrowRight moves, still a single tab stop.
                await page.keyboard.press('ArrowRight')
                const next = await activeIndex(page)
                expect(next, `${variant.id}: ArrowRight`).not.toBe(first)
                expect(await tabbablePoints(page), `${variant.id}: roving`).toBe(charts)
                await page.keyboard.press('ArrowLeft')
                expect(await activeIndex(page), `${variant.id}: ArrowLeft returns`).toBe(first)
                // 3. Home / End.
                await page.keyboard.press('End')
                expect(await activeIndex(page), `${variant.id}: End`).toBe(firstPoints - 1)
                await page.keyboard.press('Home')
                expect(await activeIndex(page), `${variant.id}: Home`).toBe(0)
            }

            // 4. Enter and Space emit like a click.
            await page.keyboard.press('Enter')
            await expect.poll(() => benchEvents(page).count(), { message: `${ variant.id }: Enter emits` }).toBeGreaterThan(0)
            const afterEnter = await benchEvents(page).count()
            expect(afterEnter, `${variant.id}: Enter emits`).toBeGreaterThan(0)
            await page.keyboard.press('Space')
            await expect.poll(() => benchEvents(page).count(), { message: `${ variant.id }: Space emits` }).toBeGreaterThan(afterEnter)
            const afterSpace = await benchEvents(page).count()
            expect(afterSpace, `${variant.id}: Space emits`).toBeGreaterThan(afterEnter)

            // 5. Tab leaves the chart in one keystroke (to the next chart, or out).
            await page.keyboard.press('Tab')
            const stillInFirst = await page.evaluate((sel) => {
                const svg = [...document.querySelectorAll('svg')].find((el) => el.querySelector(sel))!
                return svg.contains(document.activeElement)
            }, POINTS)
            expect(stillInFirst, `${variant.id}: Tab leaves the first chart`).toBe(false)
        }
        expect(probed, `${ suffix }: at least one scene with focusable points`).toBeGreaterThan(0)
    })
}

/*
 * Vertical arrows. A chart with several series moves between series at the
 * same position; a single-series chart treats Up/Down like Left/Right (the
 * listbox / radio-group behaviour), so a vertical key is never dead.
 */
test('cartesian : ArrowDown/ArrowUp change series at the same position', async ({ page }) => {
    test.setTimeout(120_000)
    // FIXTURE_SALES_SERIES has two series: the scenes of `scenesOf('cartesian')` are tried until one draws >= 2 point series
    let tested = false
    for (const { scene } of scenesOf('cartesian')) {
        await openBench(page, scene)
        if (!(await page.locator('svg').first().waitFor({ timeout: 8_000 }).then(() => true, () => false))) continue
        const series = await page.evaluate(() => new Set([...document.querySelectorAll('svg [data-cy^="origam-chart-point-"]')].map((e) => e.getAttribute('data-cy')!.split('-')[3])).size)
        if (series < 2) continue
        await page.evaluate(() => (document.querySelector('svg [data-cy="origam-chart-point-0-1"]') as HTMLElement).focus())
        await page.keyboard.press('ArrowDown')
        expect(await page.evaluate(() => document.activeElement?.getAttribute('data-cy'))).toBe('origam-chart-point-1-1')
        await page.keyboard.press('ArrowUp')
        expect(await page.evaluate(() => document.activeElement?.getAttribute('data-cy'))).toBe('origam-chart-point-0-1')
        tested = true
        break
    }
    expect(tested, 'a scene with >= 2 point series').toBe(true)
})
