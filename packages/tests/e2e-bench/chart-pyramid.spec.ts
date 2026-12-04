import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartPyramid — migrated from `e2e/chart-pyramid.spec.ts` (#1727, L1).
 * `selectHstOption('Type', …)` → `setProps` on the mounted instance. The
 * Histoire version carried two `test.fixme` (3 / 8 slices: no story control
 * varied the series length); a scene needs no story control, so they are real
 * tests here.
 */
const FIXTURE_FUNNEL_CATEGORIES = ['Visitors', 'Leads', 'Prospects', 'Demos', 'Customers']
const FIXTURE_FUNNEL = [
    { name: 'Pipeline', data: [1000, 600, 200, 80, 50] }
]
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]

const PYRAMID = '[data-cy="origam-chart-pyramid"]'
const SLICES = `${ PYRAMID } [data-cy^="origam-chart-pyramid-slice-"]`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartPyramid', {
    type: 'funnel', series: FIXTURE_FUNNEL, categories: FIXTURE_FUNNEL_CATEGORIES, title: 'Conversion pyramid', subtitle: 'Q1 2026',
    showLegend: true, legendPosition: 'bottom', showTooltip: true, animated: true, animationDuration: 600, labelPlacement: 'auto', sliceGap: 0, height: 360
}, { id: 'pyr' })

/** Variant « Design » (animation off: the slice path is read right after a prop change). */
const DESIGN = instance('OrigamChartPyramid', {
    type: 'funnel', series: FIXTURE_FUNNEL, categories: FIXTURE_FUNNEL_CATEGORIES, legendPosition: 'bottom', height: 360,
    title: 'Conversion pyramid', subtitle: 'Q1 2026', animated: false
}, { id: 'pyr' })

/** Variant « Design » of the generic `OrigamChart` shell. */
const SHELL = instance('OrigamChart', { type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: 320, title: 'Monthly sales', subtitle: '2025 vs 2026' }, { id: 'shell' })

const slicesOf = (n: number) => instance('OrigamChartPyramid', {
    type: 'funnel', series: [{ name: 'Pipeline', data: Array.from({ length: n }, (_, i) => 1000 - i * 100) }],
    categories: Array.from({ length: n }, (_, i) => `Step ${ i + 1 }`), height: 360
}, { id: 'pyr' })

test.describe('OrigamChartPyramid — Default (funnel)', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(PYRAMID).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ PYRAMID } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders exactly 5 trapezoid slices (FIXTURE_FUNNEL has 5 data points)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(SLICES)).toHaveCount(5, { timeout: 6000 })
    })

    test('each slice path has a non-empty d attribute', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const slices = sandbox.locator(SLICES)
        await expect(slices).toHaveCount(5, { timeout: 6000 })
        for (let i = 0; i < 5; i++) {
            const d = await slices.nth(i).getAttribute('d')
            expect(d).toBeTruthy()
            expect(d!.startsWith('M')).toBe(true)
        }
    })
})

test.describe('OrigamChartPyramid — Funnel variant', () => {
    test('funnel type renders 5 slices', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'pyr', { type: 'funnel' })
        await expect(sandbox.locator(SLICES)).toHaveCount(5, { timeout: 6000 })
    })

    test('pyramid type renders 5 slices', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'pyr', { type: 'pyramid' })
        await expect(sandbox.locator(SLICES)).toHaveCount(5, { timeout: 6000 })
    })

    test('funnel slice 0 is wider at the top than slice 4', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const slice0 = sandbox.locator('[data-cy="origam-chart-pyramid-slice-0"]')
        const slice4 = sandbox.locator('[data-cy="origam-chart-pyramid-slice-4"]')
        await expect(slice4).toBeAttached({ timeout: 6000 })

        const d0 = await slice0.getAttribute('d')
        const d4 = await slice4.getAttribute('d')
        expect(d0).toBeTruthy()
        expect(d4).toBeTruthy()

        // The first `M x,y` is the left edge of each slice top. Funnel: slice 0 top is widest → its left x is lower.
        const extractTopLeft = (d: string): number => {
            const m = d.match(/M\s*([\d.]+),/)
            return m ? parseFloat(m[1]) : 0
        }
        expect(extractTopLeft(d0!)).toBeLessThan(extractTopLeft(d4!))
    })
})

test.describe('OrigamChartPyramid — series slice count variations', () => {
    test('3-slice variant renders exactly 3 paths', async ({ page }) => {
        const sandbox = await openBench(page, slicesOf(3))
        await expect(sandbox.locator(SLICES)).toHaveCount(3, { timeout: 6000 })
    })

    test('8-slice variant renders exactly 8 paths', async ({ page }) => {
        const sandbox = await openBench(page, slicesOf(8))
        await expect(sandbox.locator(SLICES)).toHaveCount(8, { timeout: 6000 })
    })
})

test.describe('OrigamChartPyramid — legend toggle', () => {
    test('clicking first legend item hides slice 0 and applies --hidden modifier', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const slices = sandbox.locator(SLICES)
        await expect(slices).toHaveCount(5, { timeout: 6000 })

        const legendItems = sandbox.locator(`${ PYRAMID } .origam-chart__legend-item`)
        await expect(legendItems.first()).toBeVisible()
        await legendItems.first().click()

        await expect(slices).toHaveCount(4, { timeout: 4000 })
        await expect(legendItems.first()).toHaveClass(/origam-chart__legend-item--hidden/, { timeout: 4000 })
    })

    test('re-clicking the hidden legend item restores 5 slices', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const slices = sandbox.locator(SLICES)
        const legendItems = sandbox.locator(`${ PYRAMID } .origam-chart__legend-item`)
        await expect(slices).toHaveCount(5, { timeout: 6000 })

        await legendItems.first().click()
        await expect(slices).toHaveCount(4)

        await legendItems.first().click()
        await expect(slices).toHaveCount(5)
        await expect(legendItems.first()).not.toHaveClass(/origam-chart__legend-item--hidden/)
    })
})

test.describe('OrigamChartPyramid — accessibility', () => {
    test('each slice has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const slices = sandbox.locator(SLICES)
        await expect(slices).toHaveCount(5, { timeout: 6000 })
        for (let i = 0; i < 5; i++) {
            await expect(slices.nth(i)).toHaveAttribute('role', 'button')
            expect(await slices.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each slice is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const slices = sandbox.locator(SLICES)
        await expect(slices).toHaveCount(5, { timeout: 6000 })
        for (let i = 0; i < 5; i++) {
            await expect(slices.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })
})

test.describe('OrigamChart shell — pyramid / funnel dispatch', () => {
    // The shell's Design fixture is FIXTURE_SALES_SERIES × FIXTURE_MONTHS: 12 slices for both types.
    test('Design Variant Type=funnel dispatches to OrigamChartPyramid (12 slices)', async ({ page }) => {
        const sandbox = await openBench(page, SHELL)
        await setProps(page, 'shell', { type: 'funnel' })

        await expect(sandbox.locator('[data-cy~="origam-chart--funnel"]')).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('[data-cy^="origam-chart-pyramid-slice-"]')).toHaveCount(12, { timeout: 8000 })
    })

    test('Design Variant Type=pyramid dispatches to OrigamChartPyramid (12 slices)', async ({ page }) => {
        const sandbox = await openBench(page, SHELL)
        await setProps(page, 'shell', { type: 'pyramid' })

        await expect(sandbox.locator('[data-cy~="origam-chart--pyramid"]')).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('[data-cy^="origam-chart-pyramid-slice-"]')).toHaveCount(12, { timeout: 8000 })
    })
})

test.describe('OrigamChartPyramid — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartPyramid', { type: 'funnel', series: [], categories: [], height: 320, title: 'Empty state' }, {
            id: 'pyr',
            slotTexts: { empty: 'No pipeline data yet for this period.' }
        }))
        const empty = sandbox.locator('[data-cy="origam-chart-pyramid-empty"]')
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No pipeline data')
    })
})
