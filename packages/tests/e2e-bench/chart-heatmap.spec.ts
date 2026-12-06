import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartHeatmap — migrated from `e2e/chart-heatmap.spec.ts` (#1727, L1).
 * Controls (`selectHstOption` / `fillHstNumber` / `toggleHstCheckbox`) →
 * `setProps` on the mounted instance; Events tab → bench emit log.
 */
const CHART = '[data-cy="origam-chart-heatmap"]'
const CELLS = `${ CHART } [data-cy^="origam-chart-heatmap-cell-"]:not([data-cy*="-group-"])`

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + 'h')
const seedRandom = (seed: number): (() => number) => {
    let s = seed
    return () => {
        s = (s * 16807 + 0) % 2147483647
        return (s - 1) / 2147483646
    }
}
const buildActivityData = (): Array<{ x: number | string, y: number | string, value: number }> => {
    const rand = seedRandom(42)
    const data: Array<{ x: number | string, y: number | string, value: number }> = []
    for (const day of DAYS) {
        for (const hour of HOURS) {
            const base = rand() * 5
            const spike = rand() > 0.93 ? rand() * 45 : 0
            data.push({ x: hour, y: day, value: Math.round(base + spike) })
        }
    }
    return data
}
const FIXTURE_ACTIVITY = [
    { name: 'Commits', data: buildActivityData() }
]

/** Variants « Default » / « Design » (same init-state). Animation off for the reads that follow a prop change. */
const DEFAULT = instance('OrigamChartHeatmap', {
    series: FIXTURE_ACTIVITY, xCategories: HOURS, yCategories: DAYS,
    title: 'GitHub-style activity grid', subtitle: 'Commits per weekday × hour',
    colorRange: ['info', 'danger'], cellGap: 2, showLabel: true, showAxis: true,
    showGradientLegend: true, showLegend: true, legendPosition: 'bottom', animated: true, showTooltip: true, height: 440
}, { id: 'heat' })
const STATIC = instance('OrigamChartHeatmap', { ...DEFAULT.props, animated: false }, { id: 'heat' })

test.describe('OrigamChartHeatmap — Default (activity grid)', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(CHART).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ CHART } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders exactly 168 cells for 7-day × 24-hour grid', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(CELLS)).toHaveCount(168, { timeout: 8000 })
    })

    test('each cell rect has non-zero width and height', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const cells = sandbox.locator(CELLS)
        await expect(cells.first()).toBeAttached({ timeout: 6000 })
        expect(await cells.count()).toBeGreaterThan(0)

        const firstCell = cells.first()
        expect(parseFloat((await firstCell.getAttribute('width'))!)).toBeGreaterThan(0)
        expect(parseFloat((await firstCell.getAttribute('height'))!)).toBeGreaterThan(0)
    })
})

test.describe('OrigamChartHeatmap — colorRange variant', () => {
    test('info→danger and primary→warning produce distinct gradient bar colours', async ({ page }) => {
        const sandbox = await openBench(page, STATIC)
        const cells = sandbox.locator(CELLS)

        await expect(cells).toHaveCount(168, { timeout: 8000 })
        const styleA = await cells.last().getAttribute('style')

        await setProps(page, 'heat', { colorRange: ['primary', 'warning'] })
        await expect.poll(() => cells.last().getAttribute('style'), { timeout: 6000 }).not.toEqual(styleA)
        const styleB = await cells.last().getAttribute('style')

        expect(styleA).toContain('fill')
        expect(styleB).toContain('fill')
    })
})

test.describe('OrigamChartHeatmap — cellGap variant', () => {
    test('compact (gap=0) and spaced (gap=6) charts both render 168 cells', async ({ page }) => {
        const sandbox = await openBench(page, STATIC)
        const cells = sandbox.locator(CELLS)

        await setProps(page, 'heat', { cellGap: 0 })
        await expect(cells).toHaveCount(168, { timeout: 6000 })
        // the geometry follows the measured width after the first paint: settle on a width before reading it
        await expect.poll(async () => parseFloat((await cells.first().getAttribute('width')) ?? '0'), { timeout: 6000 }).toBeGreaterThan(0)
        const wCompact = parseFloat((await cells.first().getAttribute('width'))!)

        await setProps(page, 'heat', { cellGap: 6 })
        await expect(cells).toHaveCount(168, { timeout: 6000 })
        await expect.poll(async () => parseFloat((await cells.first().getAttribute('width')) ?? '0'), { timeout: 6000 }).toBeLessThan(wCompact)
    })
})

test.describe('OrigamChartHeatmap — showLabel / showAxis flags', () => {
    test('both-on chart shows axis elements and label elements', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const chart = sandbox.locator(CHART)
        await expect(chart).toBeVisible({ timeout: 8000 })

        await expect(chart.locator('[data-cy^="origam-chart-heatmap-x-label-"]').first()).toBeVisible({ timeout: 4000 })
        await expect(chart.locator('[data-cy^="origam-chart-heatmap-y-label-"]').first()).toBeVisible({ timeout: 4000 })
    })

    test('both-off chart has no axis or label elements', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const chart = sandbox.locator(CHART)
        await expect(chart).toBeVisible({ timeout: 8000 })
        // there was an axis to remove
        await expect(chart.locator('[data-cy="origam-chart-heatmap-x-axis"]')).toHaveCount(1)

        await setProps(page, 'heat', { showLabel: false, showAxis: false })
        await expect(chart.locator('[data-cy="origam-chart-heatmap-x-axis"]')).toHaveCount(0)
        await expect(chart.locator('[data-cy="origam-chart-heatmap-y-axis"]')).toHaveCount(0)
    })
})

test.describe('OrigamChartHeatmap — accessibility', () => {
    test('each cell has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const cells = sandbox.locator(CELLS)
        await expect(cells.first()).toBeAttached({ timeout: 6000 })
        const count = await cells.count()
        expect(count).toBeGreaterThan(0)

        for (let i = 0; i < Math.min(count, 5); i++) {
            await expect(cells.nth(i)).toHaveAttribute('role', 'button')
            const label = await cells.nth(i).getAttribute('aria-label')
            expect(label).toBeTruthy()
            expect(label).toContain('×')
        }
    })

    test('each cell is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const cells = sandbox.locator(CELLS)
        await expect(cells).toHaveCount(168, { timeout: 8000 })

        for (let i = 0; i < 5; i++) {
            await expect(cells.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })
})

test.describe('OrigamChartHeatmap — emit', () => {
    test('clicking a cell appends a point-click log line', async ({ page }) => {
        // the Variant passes its OWN data-cy, which replaces the component's static one on that element
        const sandbox = await openBench(page, instance('OrigamChartHeatmap', {
            series: FIXTURE_ACTIVITY, xCategories: HOURS, yCategories: DAYS, height: 400, title: 'Click a cell', 'data-cy': 'heatmap-emit-point-click-chart'
        }, { id: 'heat' }))

        const firstCell = sandbox.locator('[data-cy="heatmap-emit-point-click-chart"] [data-cy^="origam-chart-heatmap-cell-"]:not([data-cy*="-group-"])').first()
        await expect(firstCell).toBeVisible({ timeout: 8000 })
        await firstCell.click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChartHeatmap — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartHeatmap', { series: [], height: 320, title: 'Empty state', 'data-cy': 'heatmap-slot-empty-chart' }, {
            id: 'heat',
            slotTexts: { empty: 'No activity data' }
        }))
        const empty = sandbox.locator('[data-cy="heatmap-slot-empty-chart"] [data-cy="origam-chart-heatmap-empty"]')
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No activity data')
    })
})
