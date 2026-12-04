import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartSunburst — migrated from `e2e/chart-sunburst.spec.ts` (#1727,
 * L1). `fillHstNumber('Inner Radius')` → `setProps` on the mounted instance;
 * Events tab → bench emit log. The « colorScheme » test was `test.fixme` in
 * Histoire (no control set colorScheme) and stays `test.fixme`.
 */
const BUDGET_DATA = [
    {
        name: 'Engineering',
        value: 50,
        children: [
            {
                name: 'Frontend',
                value: 20,
                children: [
                    { name: 'Vue',     value: 8 },
                    { name: 'React',   value: 7 },
                    { name: 'Tooling', value: 5 }
                ]
            },
            {
                name: 'Backend',
                value: 20,
                children: [
                    { name: 'Node',   value: 10 },
                    { name: 'Python', value: 6 },
                    { name: 'Go',     value: 4 }
                ]
            },
            { name: 'DevOps', value: 10 }
        ]
    },
    {
        name: 'Marketing',
        value: 30,
        children: [
            { name: 'Digital', value: 20 },
            { name: 'Print',   value: 10 }
        ]
    },
    { name: 'Sales', value: 20 }
]
const FIXTURE_BUDGET_SERIES = [
    { name: 'Budget', data: BUDGET_DATA }
]

const ROOT = '[data-cy="origam-chart-sunburst"]'
const ARCS = `${ ROOT } .origam-chart__sunburst-arc`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartSunburst', {
    series: FIXTURE_BUDGET_SERIES, title: 'Budget Breakdown', subtitle: 'Q1 2026', innerRadius: 0.15, ringPadding: 1,
    legendPosition: 'bottom', showLegend: true, showLabel: true, showTooltip: true, animated: true, animationDuration: 600, height: 400
}, { id: 'sun' })

/** Variant « Design » (animation off: the arc path is read right after a prop change). */
const DESIGN = instance('OrigamChartSunburst', {
    series: FIXTURE_BUDGET_SERIES, title: 'Budget Breakdown', subtitle: 'Q1 2026', innerRadius: 0.15, ringPadding: 1,
    legendPosition: 'bottom', showLegend: true, showLabel: true, animated: false, height: 380
}, { id: 'sun' })

test.describe('OrigamChartSunburst — Default', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(ROOT).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ ROOT } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders arc paths for the budget tree nodes', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const arcs = sandbox.locator(ARCS)
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        expect(await arcs.count()).toBeGreaterThan(2)
    })

    test('each arc path has a non-empty d attribute starting with M', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const arcs = sandbox.locator(ARCS)
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        const count = await arcs.count()
        expect(count).toBeGreaterThan(0)
        for (let i = 0; i < count; i++) {
            const d = await arcs.nth(i).getAttribute('d')
            expect(d).toBeTruthy()
            expect(d!.trim().startsWith('M')).toBe(true)
        }
    })

    test('each arc is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const arcs = sandbox.locator(ARCS)
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        const count = await arcs.count()
        for (let i = 0; i < count; i++) {
            await expect(arcs.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })

    test('each arc has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const arcs = sandbox.locator(ARCS)
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        const count = await arcs.count()
        for (let i = 0; i < count; i++) {
            await expect(arcs.nth(i)).toHaveAttribute('role', 'button')
            expect(await arcs.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })
})

test.describe('OrigamChartSunburst — innerRadius prop', () => {
    test('pie (innerRadius=0) and donut (innerRadius=0.4) produce distinct arc paths', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const arcs = sandbox.locator(ARCS)

        await setProps(page, 'sun', { innerRadius: 0 })
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        const pieD0 = await arcs.first().getAttribute('d')

        await setProps(page, 'sun', { innerRadius: 0.4 })
        await expect.poll(() => arcs.first().getAttribute('d'), { timeout: 6000 }).not.toEqual(pieD0)
    })
})

test.describe('OrigamChartSunburst — colorScheme prop [REMOVED FROM STORY]', () => {
    test('default and custom colorScheme render distinct fill styles', () => {
        test.fixme(true, 'No control anywhere in the story sets colorScheme — nothing to port from Histoire (see e2e/chart-sunburst.spec.ts history)')
    })
})

test.describe('OrigamChartSunburst — legend toggle', () => {
    test('clicking first legend item hides that root subtree', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const arcs = sandbox.locator(ARCS)
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        const countBefore = await arcs.count()
        expect(countBefore).toBeGreaterThan(0)

        const legendItems = sandbox.locator(`${ ROOT } .origam-chart__legend-item`)
        await expect(legendItems.first()).toBeVisible()
        await legendItems.first().click()

        await expect.poll(() => arcs.count(), { timeout: 4000 }).toBeLessThan(countBefore)
        await expect(legendItems.first()).toHaveClass(/origam-chart__legend-item--hidden/, { timeout: 4000 })
    })

    test('re-clicking restores the hidden subtree', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const arcs = sandbox.locator(ARCS)
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        const countBefore = await arcs.count()

        const legendItems = sandbox.locator(`${ ROOT } .origam-chart__legend-item`)
        await legendItems.first().click()
        await expect.poll(() => arcs.count(), { timeout: 4000 }).toBeLessThan(countBefore)

        await legendItems.first().click()

        await expect(arcs).toHaveCount(countBefore)
        await expect(legendItems.first()).not.toHaveClass(/origam-chart__legend-item--hidden/)
    })
})

test.describe('OrigamChartSunburst — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartSunburst', { series: [], height: 320, title: 'Empty state' }, {
            id: 'sun',
            slotTexts: { empty: 'No hierarchy data available for this period.' }
        }))
        const empty = sandbox.locator(`${ ROOT } [data-cy="origam-chart-sunburst-empty"]`)
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No hierarchy data')
    })
})

test.describe('OrigamChartSunburst — emit', () => {
    test('point-click emit appends a log line', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartSunburst', { series: FIXTURE_BUDGET_SERIES, height: 360, title: 'Click a node' }, { id: 'sun' }))
        const arcs = sandbox.locator(ARCS)
        await expect(arcs.first()).toBeVisible({ timeout: 8000 })
        await arcs.first().click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})
