import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartCartesian — stacking probes, incl. `stacking='percent'`.
 * Migrated from `e2e/chart-cartesian.spec.ts` (#1727, L1): the Histoire
 * « Functional » controls (Type / Stacked / Stacking Mode) become `setProps`
 * on the mounted instance. `animated: false` so the bar geometry is read
 * settled, not mid-entry-animation.
 */
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]

const CHART = '[data-cy="origam-chart-cartesian"]'

/** Variant « Functional » (its init-state). */
const FUNCTIONAL = instance('OrigamChartCartesian', {
    type: 'line', stacked: false, stacking: 'normal', smoothing: 'none', animated: false,
    showGrid: true, showAxis: true, showLegend: true, showTooltip: true, zoomable: false,
    series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: '360'
}, { id: 'cart' })

test.describe('OrigamChartCartesian — stacking (normal vs percent)', () => {
    test('renders both normal and percent stacked charts in the side-by-side Variant', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        await setProps(page, 'cart', { type: 'column', stacked: true })
        await expect(sandbox.locator(CHART)).toBeVisible({ timeout: 8000 })

        await setProps(page, 'cart', { stacking: 'percent' })
        await expect(sandbox.locator(CHART)).toBeVisible({ timeout: 8000 })
    })

    test('normal stacked chart emits rects', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        await setProps(page, 'cart', { type: 'column', stacked: true })

        const rects = sandbox.locator(`${ CHART } rect.origam-chart__bar`)
        await expect(rects.first()).toBeVisible({ timeout: 8000 })
        expect(await rects.count()).toBeGreaterThan(0)
    })

    test('percent stacked chart emits rects', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        await setProps(page, 'cart', { type: 'column', stacked: true, stacking: 'percent' })

        const rects = sandbox.locator(`${ CHART } rect.origam-chart__bar`)
        await expect(rects.first()).toBeVisible({ timeout: 8000 })
        expect(await rects.count()).toBeGreaterThan(0)
    })

    test('percent stacked chart SVG carries a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        await setProps(page, 'cart', { type: 'column', stacked: true, stacking: 'percent' })

        const svg = sandbox.locator(`${ CHART } svg`).first()
        await expect(svg).toBeVisible()
        expect(await svg.getAttribute('aria-label')).toBeTruthy()
    })

    test('percent stacked chart: all columns at the same X share the same total height (100%)', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        await setProps(page, 'cart', { type: 'column', stacked: true, stacking: 'percent' })

        const svg = sandbox.locator(`${ CHART } svg`).first()
        await expect(svg).toBeVisible()
        const rects = svg.locator('rect.origam-chart__bar')
        await expect(rects.first()).toBeVisible({ timeout: 8000 })
        const count = await rects.count()
        expect(count).toBeGreaterThan(0)

        // Rects come series by series; group by the rounded x so every bar of a column slot accumulates.
        const heightByX: Record<string, number> = {}
        for (let i = 0; i < count; i++) {
            const rect = rects.nth(i)
            const x = parseFloat((await rect.getAttribute('x')) ?? '0')
            const y = parseFloat((await rect.getAttribute('y')) ?? '0')
            const h = parseFloat((await rect.getAttribute('height')) ?? '0')
            const xKey = Math.round(x).toString()
            heightByX[xKey] = (heightByX[xKey] ?? 0) + h + y
        }

        const totalHeights = Object.values(heightByX).filter(Boolean)
        expect(totalHeights.length).toBeGreaterThan(1)
        // Relative tolerance: per-segment pixel rounding accumulates differently per category.
        const mean = totalHeights.reduce((sum, h) => sum + h, 0) / totalHeights.length
        for (const h of totalHeights) {
            expect(Math.abs(h - mean) / mean).toBeLessThan(0.03)
        }
    })
})

test.describe('OrigamChartCartesian — stacked (normal) variant', () => {
    test('stacked and unstacked column charts render the same rect count', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        await setProps(page, 'cart', { type: 'column' })
        const rects = sandbox.locator(`${ CHART } rect.origam-chart__bar`)

        await expect(rects.first()).toBeVisible({ timeout: 8000 })
        const unstackedCount = await rects.count()

        await setProps(page, 'cart', { stacked: true })
        await expect(rects.first()).toBeVisible()
        const stackedCount = await rects.count()

        expect(stackedCount).toBeGreaterThan(0)
        expect(unstackedCount).toBeGreaterThan(0)
        expect(stackedCount).toBe(unstackedCount)
    })
})
