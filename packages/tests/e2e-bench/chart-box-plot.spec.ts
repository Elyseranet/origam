import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartBoxPlot — migrated from `e2e/chart-box-plot.spec.ts` (#1727, L1).
 *
 * Histoire → bench: `openVariant(title)` becomes a scene (props copied from
 * `OrigamChartBoxPlot.story.vue`), `fillHstNumber` / `toggleHstCheckbox`
 * become `setProps` on the MOUNTED instance (no remount), and the Events tab
 * becomes the bench's emit log. The Histoire version had two
 * `test.skip(true, 'STORY GAP …')` raw-samples tests: a scene needs no story
 * fixture, so they are real tests here.
 */
const PLOT = '[data-cy="origam-chart-box-plot"]'

const API_DATA = [
    { category: '/users', min: 12, q1: 18, median: 24, q3: 32, max: 58, outliers: [120, 180] },
    { category: '/products', min: 20, q1: 28, median: 38, q3: 52, max: 90, outliers: [150] },
    { category: '/orders', min: 45, q1: 58, median: 70, q3: 88, max: 132, outliers: [] },
    { category: '/payments', min: 80, q1: 95, median: 115, q3: 140, max: 200, outliers: [320, 450] },
    { category: '/auth', min: 8, q1: 12, median: 16, q3: 22, max: 40, outliers: [] }
]
const API_SERIES = [{ name: 'API response time (ms)', data: API_DATA }]

const RAW_SERIES = [{
    name: 'Latency',
    data: [
        { category: 'Mon', samples: [10, 12, 14, 15, 16, 18, 20, 22, 60] },
        { category: 'Wed', samples: [8, 9, 11, 12, 13, 15, 16, 18, 19] },
        { category: 'Fri', samples: [20, 22, 25, 27, 30, 33, 35, 38, 40] }
    ]
}]

/** Variants « Default » / « Design » / « Functional ». */
const DEFAULT = instance('OrigamChartBoxPlot', { series: API_SERIES, title: 'API Response Time', subtitle: 'Distribution per endpoint (ms)', height: 400, showOutliers: true, boxWidth: 0.6 }, { id: 'box' })
/** Variant « Events - point-click ». */
const EVENTS = instance('OrigamChartBoxPlot', { series: API_SERIES, height: 360, title: 'Click a box or outlier' }, { id: 'box' })
/** Variant « Slots - Empty » — the `#empty` slot text. */
const EMPTY = instance('OrigamChartBoxPlot', { series: [], height: 320, title: 'Empty state' }, { id: 'box', slotTexts: { empty: 'No distribution data available for this period.' } })

test.describe('OrigamChartBoxPlot — Default (pre-aggregated)', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(PLOT).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — root is a native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ PLOT } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders exactly 5 box groups for 5 API categories', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const boxes = sandbox.locator(`${ PLOT } [data-cy^="origam-chart-box-group-"]`)
        await expect(boxes).toHaveCount(5, { timeout: 6000 })
    })

    test('each box group has a rect element', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        for (let i = 0; i < 5; i++) {
            await expect(sandbox.locator(`[data-cy="origam-chart-box-rect-${ i }"]`)).toBeVisible({ timeout: 6000 })
        }
    })

    test('each box group has a median line', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        // SVG <line> has a zero-area box: toBeAttached + attribute, not toBeVisible.
        for (let i = 0; i < 5; i++) {
            const median = sandbox.locator(`[data-cy="origam-chart-box-median-${ i }"]`)
            await expect(median).toBeAttached({ timeout: 6000 })
            await expect(median).toHaveAttribute('x1')
        }
    })

    test('each box group has upper and lower whiskers', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        for (let i = 0; i < 5; i++) {
            const upper = sandbox.locator(`[data-cy="origam-chart-box-whisker-upper-${ i }"]`)
            const lower = sandbox.locator(`[data-cy="origam-chart-box-whisker-lower-${ i }"]`)
            await expect(upper).toBeAttached({ timeout: 6000 })
            await expect(upper).toHaveAttribute('y1')
            await expect(lower).toBeAttached({ timeout: 6000 })
            await expect(lower).toHaveAttribute('y1')
        }
    })
})

test.describe('OrigamChartBoxPlot — raw samples', () => {
    test('renders exactly 3 boxes for Mon/Wed/Fri fixture', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartBoxPlot', { series: RAW_SERIES, height: 360 }, { id: 'box' }))
        await expect(sandbox.locator(`${ PLOT } [data-cy^="origam-chart-box-group-"]`)).toHaveCount(3, { timeout: 6000 })
    })

    test('each raw-samples box has a rect and median line', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartBoxPlot', { series: RAW_SERIES, height: 360 }, { id: 'box' }))
        for (let i = 0; i < 3; i++) {
            await expect(sandbox.locator(`[data-cy="origam-chart-box-rect-${ i }"]`)).toBeVisible({ timeout: 6000 })
            await expect(sandbox.locator(`[data-cy="origam-chart-box-median-${ i }"]`)).toBeAttached()
        }
    })
})

test.describe('OrigamChartBoxPlot — boxWidth prop', () => {
    test('slim (0.3) rect is narrower than wide (0.9) rect', async ({ page }) => {
        // animated: false — the rect width must not be read mid-entry-animation
        const sandbox = await openBench(page, instance('OrigamChartBoxPlot', { ...DEFAULT.props, animated: false }, { id: 'box' }))
        const rect = sandbox.locator(`${ PLOT } [data-cy="origam-chart-box-rect-0"]`)

        await setProps(page, 'box', { boxWidth: 0.3 })
        await expect(rect).toBeVisible({ timeout: 6000 })
        const slimWidth = Number(await rect.getAttribute('width'))

        await setProps(page, 'box', { boxWidth: 0.9 })
        await expect.poll(async () => Number(await rect.getAttribute('width')), { timeout: 6000 }).toBeGreaterThan(slimWidth)
    })
})

test.describe('OrigamChartBoxPlot — showOutliers prop', () => {
    test('showOutliers=true: /users box (index 0) has outlier circles', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(`${ PLOT } [data-cy^="origam-chart-box-outlier-0-"]`)).toHaveCount(2, { timeout: 6000 })
    })

    test('showOutliers=false: no outlier circles anywhere', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const outliers = sandbox.locator(`${ PLOT } [data-cy^="origam-chart-box-outlier-"]`)
        await expect(outliers.first()).toBeAttached({ timeout: 6000 }) // there were some to remove
        await setProps(page, 'box', { showOutliers: false })
        await expect(outliers).toHaveCount(0, { timeout: 6000 })
    })
})

test.describe('OrigamChartBoxPlot — accessibility', () => {
    test('each box group has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const boxes = sandbox.locator(`${ PLOT } [data-cy^="origam-chart-box-group-"]`)
        await expect(boxes).toHaveCount(5, { timeout: 6000 })

        for (let i = 0; i < 5; i++) {
            await expect(boxes.nth(i)).toHaveAttribute('role', 'button')
            expect(await boxes.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each box group is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const boxes = sandbox.locator(`${ PLOT } [data-cy^="origam-chart-box-group-"]`)
        await expect(boxes).toHaveCount(5, { timeout: 6000 })

        for (let i = 0; i < 5; i++) {
            await expect(boxes.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })
})

test.describe('OrigamChartBoxPlot — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        const empty = sandbox.locator(`${ PLOT } [data-cy="origam-chart-box-plot-empty"]`)
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No distribution data available')
    })
})

test.describe('OrigamChartBoxPlot — emit', () => {
    test('clicking a box appends to the emit log', async ({ page }) => {
        const sandbox = await openBench(page, EVENTS)
        await expect(sandbox.locator(`${ PLOT } [data-cy="origam-chart-box-group-0"]`)).toBeAttached({ timeout: 6000 })
        const boxRect = sandbox.locator(`${ PLOT } [data-cy="origam-chart-box-rect-0"]`)
        await expect(boxRect).toBeVisible({ timeout: 6000 })
        await boxRect.click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})
