import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartBullet — migrated from `e2e/chart-bullet.spec.ts` (#1727, L1).
 * Controls (`selectHstOption` / `fillHstNumber` / `fillHstText`) → `setProps`
 * on the mounted instance; Events tab → bench emit log. The Histoire version
 * skipped the "5 KPI" test for a STORY GAP — a scene needs no story fixture,
 * so it is a real test here.
 */
const BULLET = '[data-cy="origam-chart-bullet"]'

const CATEGORIES = ['Revenue', 'Profit Margin', 'Customer Satisfaction']
const SALES = [
    { name: 'Revenue', data: [{ value: 420, target: 500, ranges: [{ to: 200 }, { to: 350 }, { to: 600 }] }] },
    { name: 'Profit Margin', data: [{ value: 28, target: 35, ranges: [{ to: 15 }, { to: 25 }, { to: 40 }] }] },
    { name: 'Customer Satisfaction', data: [{ value: 4.3, target: 4.5, ranges: [{ to: 3 }, { to: 4 }, { to: 5 }] }] }
]
const KPI5 = ['Revenue', 'Profit', 'NPS', 'Churn', 'Uptime']
const KPIS_5 = KPI5.map(name => ({ name, data: [{ value: 60, target: 80, ranges: [{ to: 40 }, { to: 70 }, { to: 100 }] }] }))

/** Variant « Default » (its init-state). */
const DEFAULT = instance('OrigamChartBullet', {
    series: SALES,
    categories: CATEGORIES,
    title: 'Sales Targets Q1 2026',
    subtitle: 'Actual vs target with qualitative ranges',
    orientation: 'horizontal',
    height: 280,
    barColor: 'primary',
    targetColor: 'danger',
    rangeColors: ['danger', 'warning', 'success'],
    barThickness: 0.45,
    showAxis: true,
    animated: true,
    animationDuration: 600
}, { id: 'bullet' })

/** Variant « Design » — animation off: bar height / range style are read right after a prop change. */
const DESIGN = instance('OrigamChartBullet', { ...DEFAULT.props, animated: false }, { id: 'bullet' })

test.describe('OrigamChartBullet — Default', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(BULLET).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ BULLET } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders 3 bullet rows for 3 sales KPIs', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(`${ BULLET } [data-cy^="origam-chart-bullet-row-"]`)).toHaveCount(3, { timeout: 6000 })
    })

    test('each bullet row has range rects, a value bar, and a target line', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)

        for (let i = 0; i < 3; i++) {
            await expect(sandbox.locator(`[data-cy="origam-chart-bullet-bar-${ i }"]`)).toBeVisible()

            // SVG <line> with a CSS-variable stroke may count as hidden: assert presence + non-zero span.
            const target = sandbox.locator(`[data-cy="origam-chart-bullet-target-${ i }"]`)
            await expect(target).toBeAttached()
            const y1 = await target.getAttribute('y1')
            const y2 = await target.getAttribute('y2')
            expect(Math.abs(Number(y2) - Number(y1))).toBeGreaterThan(0)

            await expect(sandbox.locator(`[data-cy="origam-chart-bullet-range-${ i }-0"]`)).toBeVisible()
        }
    })

    test('bars are keyboard-focusable and have aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const bar = sandbox.locator('[data-cy="origam-chart-bullet-bar-0"]').first()
        await expect(bar).toHaveAttribute('tabindex', '0')
        await expect(bar).toHaveAttribute('aria-label')
    })

    test('axis ticks render when showAxis is true', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const axisTicks = sandbox.locator(`${ BULLET } [data-cy^="origam-chart-bullet-tick-"]`)
        // tick geometry depends on a layout measurement: auto-retrying assertion, never a one-shot count
        await expect(axisTicks.first()).toBeAttached({ timeout: 6000 })
        expect(await axisTicks.count()).toBeGreaterThan(0)
    })
})

test.describe('OrigamChartBullet — Orientation', () => {
    test('horizontal and vertical variants both render 3 rows', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const rows = sandbox.locator(`${ BULLET } [data-cy^="origam-chart-bullet-row-"]`)
        await expect(rows).toHaveCount(3, { timeout: 6000 })

        await setProps(page, 'bullet', { orientation: 'vertical' })
        await expect(rows).toHaveCount(3, { timeout: 6000 })
    })
})

test.describe('OrigamChartBullet — barThickness', () => {
    test('slim and thick variants both render bar elements', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const bar = sandbox.locator(`${ BULLET } [data-cy="origam-chart-bullet-bar-0"]`)

        await setProps(page, 'bullet', { barThickness: 0.15 })
        await expect(bar).toBeVisible({ timeout: 6000 })
        const slimH = Number(await bar.getAttribute('height'))

        await setProps(page, 'bullet', { barThickness: 0.85 })
        await expect.poll(async () => Number(await bar.getAttribute('height')), { timeout: 6000 }).toBeGreaterThan(slimH)
    })
})

test.describe('OrigamChartBullet — rangeColors', () => {
    test('intent and custom range color variants both render range rects', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const range = sandbox.locator(`${ BULLET } [data-cy="origam-chart-bullet-range-0-0"]`)

        await expect(range).toBeVisible({ timeout: 6000 })
        const intentStyle = await range.getAttribute('style')

        await setProps(page, 'bullet', { rangeColors: ['#123456', 'warning', 'success'] })
        await expect.poll(() => range.getAttribute('style'), { timeout: 6000 }).not.toBe(intentStyle)
    })
})

test.describe('OrigamChartBullet — Emit point-click', () => {
    test('clicking a bar appends to the log', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartBullet', { series: SALES, categories: CATEGORIES, height: 260, title: 'Click or press Enter / Space on a bar' }, { id: 'bullet' }))
        await sandbox.locator('[data-cy="origam-chart-bullet-bar-0"]').first().click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChartBullet — Empty state', () => {
    test('renders custom empty slot when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartBullet', { series: [], categories: [], height: 260, title: 'Empty state' }, {
            id: 'bullet',
            slotTexts: { empty: 'No KPI data available for this period.' }
        }))
        const empty = sandbox.locator(`${ BULLET } [data-cy="origam-chart-bullet-empty"]`)
        await expect(empty).toBeVisible({ timeout: 6000 })
        expect(await empty.textContent()).toContain('No KPI data')
    })
})

test.describe('OrigamChartBullet — 5 KPI performance metrics', () => {
    test('renders 5 bullet rows', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartBullet', { series: KPIS_5, categories: KPI5, height: 360 }, { id: 'bullet' }))
        await expect(sandbox.locator(`${ BULLET } [data-cy^="origam-chart-bullet-row-"]`)).toHaveCount(5, { timeout: 6000 })
    })
})
