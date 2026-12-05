import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChart (the facade) — migrated from `e2e/chart.spec.ts` (#1727, L1).
 * `selectHstOption('Type')` → `setProps` on the mounted instance; Events tab →
 * bench emit log. `secondaryYAxis.format` is a function, so that Variant goes
 * through `test:ChartSecondaryYAxisFormat` (one file per case).
 */
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]
const FIXTURE_QUARTERS = ['Q1', 'Q2', 'Q3', 'Q4']
const FIXTURE_DRILLDOWN_SERIES = [
    {
        name: 'Revenue',
        color: 'primary',
        data: [
            { x: 'Q1', y: 52, drilldown: { id: 'q1', name: 'Q1' } },
            { x: 'Q2', y: 76, drilldown: { id: 'q2', name: 'Q2' } },
            { x: 'Q3', y: 91, drilldown: { id: 'q3', name: 'Q3' } },
            { x: 'Q4', y: 117, drilldown: { id: 'q4', name: 'Q4' } }
        ]
    }
]
const FIXTURE_DRILLDOWN = {
    datasets: [
        { id: 'q1', name: 'Q1', categories: ['Jan', 'Feb', 'Mar'], series: [{ name: 'Revenue', data: [12, 18, 22], color: 'primary' }] },
        { id: 'q2', name: 'Q2', categories: ['Apr', 'May', 'Jun'], series: [{ name: 'Revenue', data: [19, 25, 32], color: 'primary' }] },
        { id: 'q3', name: 'Q3', categories: ['Jul', 'Aug', 'Sep'], series: [{ name: 'Revenue', data: [28, 33, 30], color: 'primary' }] },
        { id: 'q4', name: 'Q4', categories: ['Oct', 'Nov', 'Dec'], series: [{ name: 'Revenue', data: [36, 39, 42], color: 'primary' }] }
    ]
}

/** Variant « Default » (its init-state). */
const DEFAULT = instance('OrigamChart', {
    type: 'line', title: 'Monthly sales', subtitle: '2025 vs 2026', height: 360, stacked: false, stacking: 'normal', smoothing: 'none',
    legendPosition: 'bottom', showLegend: true, showTooltip: true, showGrid: true, showAxis: true, animated: true,
    series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS
}, { id: 'chart' })

/** Variant « Design » (its init-state: FIXTURE_SALES_SERIES × FIXTURE_MONTHS, 2 series, 12 categories). */
const DESIGN = instance('OrigamChart', {
    type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: 320, title: 'Monthly sales', subtitle: '2025 vs 2026'
}, { id: 'chart' })

/** Variant « Functional - Plot overlays » (its init-state). */
const OVERLAYS = instance('OrigamChart', {
    type: 'column', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: 320, title: 'Plot overlays',
    plotBands: [{ axis: 'y', from: 20, to: 34, color: 'success', label: 'Target zone' }],
    plotLines: [{ axis: 'y', value: 30, color: 'danger', dash: 'dashed', label: 'Quota' }],
    annotations: [{ kind: 'circle', x: 'Dec', y: 52, text: 'Peak', color: 'warning', radius: 14 }]
}, { id: 'chart' })

test.describe('OrigamChart — Default (root + ARIA)', () => {
    test('renders the figure root with the expected aria-label', async ({ page }) => {
        // #426: native `<figure>` (implicit "figure" role): assert the tag, not a dropped `role` attribute.
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator('[data-cy~="origam-chart--line"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })
        expect(await host.evaluate(el => el.tagName.toLowerCase())).toBe('figure')
        await expect(host).toHaveAttribute('aria-label', /sales/i)
    })

    test('SVG carries role=group + title + desc for screen readers', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator('[data-cy~="origam-chart--line"] svg').first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })
})

test.describe('OrigamChart — type matrix', () => {
    // All tests share the « Design » fixture (2 series, 12 categories), driven via the `type` prop.
    test('line chart renders one path per series', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'chart', { type: 'line' })
        const paths = sandbox.locator('[data-cy~="origam-chart--line"] path[data-cy="origam-chart-path"]')
        await expect(paths.first()).toBeVisible({ timeout: 8000 })
        expect(await paths.count()).toBeGreaterThanOrEqual(2) // 2 series → 2 line paths
    })

    test('area chart renders area + line paths', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'chart', { type: 'area' })
        const paths = sandbox.locator('[data-cy~="origam-chart--area"] path[data-cy="origam-chart-path"]')
        await expect(paths.first()).toBeVisible({ timeout: 8000 })
        expect(await paths.count()).toBeGreaterThanOrEqual(4) // 2 series × (area + line)
    })

    test('column chart renders one <rect> per data point', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'chart', { type: 'column' })
        await expect(sandbox.locator('[data-cy~="origam-chart--column"] rect.origam-chart__bar')).toHaveCount(24) // 12 months × 2 series
    })

    test('pie chart renders one slice per category with arc commands', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'chart', { type: 'pie' })
        const slices = sandbox.locator('[data-cy~="origam-chart--pie"] path.origam-chart__slice')
        // one slice per (series × category): 2 series × 12 months
        await expect(slices).toHaveCount(24)
        expect(await slices.first().getAttribute('d')).toContain('A')
    })

    test('donut chart slices contain two arc commands', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'chart', { type: 'donut' })
        const slice = sandbox.locator('[data-cy~="origam-chart--donut"] path.origam-chart__slice').first()
        await expect(slice).toBeVisible()
        const d = await slice.getAttribute('d')
        expect((d?.match(/A/g) ?? []).length).toBe(2)
    })

    test('scatter chart renders one <circle> per data point', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'chart', { type: 'scatter' })
        await expect(sandbox.locator('[data-cy~="origam-chart--scatter"] circle.origam-chart__point')).toHaveCount(24) // 2 series × 12 months
    })

    test('radar chart renders a polygon plus rings + spokes', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'chart', { type: 'radar' })
        await expect(sandbox.locator('[data-cy~="origam-chart--radar"] polygon.origam-chart__polygon')).toHaveCount(2) // 2 series
        await expect(sandbox.locator('[data-cy~="origam-chart--radar"] polygon.origam-chart__radar-ring')).toHaveCount(4) // fixed chart configuration
    })
})

test.describe('OrigamChart — legend interaction', () => {
    // OrigamChartLegend renders a native `<ul>` (implicit list role) — no explicit `role="list"`.
    test('renders a native <ul> with one entry per series', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const legend = sandbox.locator('[data-cy="origam-chart-legend"]')
        await expect(legend).toBeVisible({ timeout: 8000 })
        expect(await legend.evaluate((el) => el.tagName.toLowerCase())).toBe('ul')
        // #777 — the toggle is a NATIVE <button> nested in each <li>, never `role="button"` on the <li> (axe aria-allowed-role).
        await expect(legend.locator('li')).toHaveCount(2)
        await expect(legend.locator('li > button')).toHaveCount(2)
        await expect(legend.locator('[role="button"]')).toHaveCount(0)
    })

    // « Default » wires legend-click AND series-toggle on one instance: the only Variant showing both fire from one click.
    test('clicking a legend item logs legend-click + series-toggle', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        // #777 — the click target is the native <button> inside the entry.
        await sandbox.locator('[data-cy="origam-chart-legend-button-0"]').click()

        const log = benchEvents(page)
        await expect(log.filter({ hasText: 'legend-click' })).not.toHaveCount(0, { timeout: 4000 })
        await expect(log.filter({ hasText: 'series-toggle' })).not.toHaveCount(0, { timeout: 4000 })
    })
})

test.describe('OrigamChart — point-click emit', () => {
    test('clicking a column emits point-click', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChart', { type: 'column', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: 300 }, { id: 'chart' }))
        await sandbox.locator('rect.origam-chart__bar').first().click({ force: true })

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChart — empty state slot', () => {
    test('renders the #empty slot when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChart', { type: 'line', series: [], height: 240 }, {
            id: 'chart',
            children: { empty: [instance('html:div', { class: 'custom-empty' }, { id: 'empty', slotContent: 'No data yet. Connect a data source to start charting.' })] }
        }))
        const host = sandbox.locator('.custom-empty')
        await expect(host).toBeVisible()
        await expect(host).toContainText(/no data yet/i)
    })
})

test.describe('OrigamChart — facade forwards the cartesian overlay props', () => {
    test('plotBands paints a band rect with its label', async ({ page }) => {
        const sandbox = await openBench(page, OVERLAYS)
        await expect(sandbox.locator('[data-cy="origam-chart-plot-band"]')).toHaveCount(1)
        await expect(sandbox.locator('[data-cy="origam-chart-plot-band-label"]')).toContainText('Target zone')
    })

    test('plotLines paints a threshold line with its label', async ({ page }) => {
        const sandbox = await openBench(page, OVERLAYS)
        await expect(sandbox.locator('[data-cy="origam-chart-plot-line"]')).toHaveCount(1)
        await expect(sandbox.locator('[data-cy="origam-chart-plot-line-label"]')).toContainText('Quota')
    })

    test('annotations paint the overlay layer', async ({ page }) => {
        const sandbox = await openBench(page, OVERLAYS)
        await expect(sandbox.locator('[data-cy="origam-chart-annotations"]')).toHaveCount(1)
        await expect(sandbox.locator('[data-cy="origam-chart-annotation-circle"]')).toHaveCount(1)
        await expect(sandbox.locator('[data-cy="origam-chart-annotation-circle-text"]')).toContainText('Peak')
    })

    test('secondaryYAxis renders the right-hand axis group', async ({ page }) => {
        const sandbox = await openBench(page, instance('test:ChartSecondaryYAxisFormat', {}, { id: 'chart-axis' }))
        await expect(sandbox.locator('[data-cy="origam-chart-axis-secondary"]')).toHaveCount(1)
        // The right axis is formatted as a percentage: proves the `format` callback of IChartSecondaryYAxis crossed the facade too.
        await expect(sandbox.locator('.origam-chart__axis-label--y-secondary').first()).toContainText('%')
    })

    test('drilldown swaps the dataset and shows the breadcrumb', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChart', {
            type: 'column', series: FIXTURE_DRILLDOWN_SERIES, categories: FIXTURE_QUARTERS, height: 320, title: 'Revenue by quarter',
            subtitle: 'Click a column to drill into its months', drilldown: FIXTURE_DRILLDOWN
        }, { id: 'chart' }))
        await expect(sandbox.locator('rect.origam-chart__bar').first()).toBeVisible({ timeout: 8000 })
        // No breadcrumb at the root level.
        await expect(sandbox.locator('[data-cy="origam-chart-cartesian-breadcrumb"]')).toHaveCount(0)
        await sandbox.locator('rect.origam-chart__bar').first().click({ force: true })
        await expect(sandbox.locator('[data-cy="origam-chart-cartesian-breadcrumb"]')).toHaveCount(1)
        await expect(sandbox.locator('[data-cy="origam-chart-cartesian-breadcrumb-back"]')).toBeVisible()
    })
})
