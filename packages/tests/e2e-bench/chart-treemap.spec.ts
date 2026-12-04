import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartTreemap — migrated from `e2e/chart-treemap.spec.ts` (#1727, L1).
 * `selectHstOption('Algorithm')` / `toggleHstCheckbox('Show Label')` →
 * `setProps` on the mounted instance.
 */
const FIXTURE_TECH = [
    {
        name: 'Tech Portfolio',
        data: [
            { name: 'AAPL', value: 25 },
            { name: 'MSFT', value: 18 },
            { name: 'GOOG', value: 14 },
            { name: 'AMZN', value: 11 },
            { name: 'NVDA', value: 9 },
            { name: 'META', value: 7 },
            { name: 'TSLA', value: 5 },
            { name: 'ORCL', value: 4 },
            { name: 'IBM', value: 4 },
            { name: 'ADBE', value: 3 }
        ]
    }
]
const FIXTURE_BUDGET = [
    {
        name: 'Budget',
        data: [
            { name: 'Engineering', value: 42 },
            { name: 'Marketing', value: 22 },
            { name: 'Sales', value: 18 },
            { name: 'Support', value: 11 },
            { name: 'Ops', value: 7 }
        ]
    }
]

const ROOT = '[data-cy="origam-chart-treemap"]'
// `rect[...]` only: the <g> wrappers share the `origam-chart-treemap-tile-` prefix ("…tile-group-N") and would double the count
const TILES = `${ ROOT } rect[data-cy^="origam-chart-treemap-tile-"]`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartTreemap', {
    series: FIXTURE_TECH, algorithm: 'squarified', height: 400, animated: true, showLegend: true, showTooltip: true, showLabel: true,
    legendPosition: 'bottom', title: 'Tech Portfolio', subtitle: '% allocation'
}, { id: 'tree' })

/** Variant « Design » (animation off: tile geometry is read right after a prop change). */
const DESIGN = instance('OrigamChartTreemap', {
    series: FIXTURE_TECH, title: 'Tech Portfolio', subtitle: '% allocation', colorScheme: [], animated: false,
    showLabel: true, algorithm: 'squarified', legendPosition: 'bottom', showLegend: true, showTooltip: true, height: 400
}, { id: 'tree' })

test.describe('OrigamChartTreemap — Default', () => {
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

    test('renders exactly 10 tiles for the FIXTURE_TECH (10 data items)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(TILES)).toHaveCount(10, { timeout: 6000 })
    })

    test('each tile rect has positive width and height attributes', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(10, { timeout: 6000 })
        for (let i = 0; i < 10; i++) {
            expect(parseFloat((await tiles.nth(i).getAttribute('width')) ?? '0')).toBeGreaterThan(0)
            expect(parseFloat((await tiles.nth(i).getAttribute('height')) ?? '0')).toBeGreaterThan(0)
        }
    })
})

test.describe('OrigamChartTreemap — algorithm variants', () => {
    test('squarified variant renders 10 tiles', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'tree', { algorithm: 'squarified' })
        await expect(sandbox.locator(TILES)).toHaveCount(10, { timeout: 6000 })
    })

    test('slice-dice variant renders 10 tiles', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'tree', { algorithm: 'slice-dice' })
        await expect(sandbox.locator(TILES)).toHaveCount(10, { timeout: 6000 })
    })

    test('squarified and slice-dice produce different tile geometries', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        // Whole-layout signature, not one tile: on a wide, low box (viewBox = measured box, #1324) the first tiles can be
        // identical full-height columns in both algorithms, and the box is wider here than in Histoire's iframe.
        const tiles = sandbox.locator(TILES)
        const signature = () => tiles.evaluateAll((els) => els.map((el) => ['x', 'y', 'width', 'height'].map((a) => el.getAttribute(a)).join(',')).join('|'))

        await setProps(page, 'tree', { algorithm: 'squarified' })
        await expect(tiles).toHaveCount(10, { timeout: 8000 })
        const squarified = await signature()

        await setProps(page, 'tree', { algorithm: 'slice-dice' })
        await expect.poll(signature, { timeout: 6000 }).not.toEqual(squarified)

        expect(squarified).toBeTruthy()
    })
})

test.describe('OrigamChartTreemap — showLabel', () => {
    test('showLabel=true renders name and value labels for large tiles', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await expect(sandbox.locator(`${ ROOT } [data-cy^="origam-chart-treemap-label-name-"]`)).not.toHaveCount(0, { timeout: 6000 })
    })

    test('showLabel=false renders no name labels', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const labels = sandbox.locator(`${ ROOT } [data-cy^="origam-chart-treemap-label-name-"]`)
        await expect(labels).not.toHaveCount(0, { timeout: 6000 }) // there were labels to remove
        await setProps(page, 'tree', { showLabel: false })
        await expect(labels).toHaveCount(0, { timeout: 4000 })
    })
})

test.describe('OrigamChartTreemap — legend toggle', () => {
    test('clicking first legend item hides one tile and applies --hidden modifier', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(10, { timeout: 6000 })

        const legendItems = sandbox.locator(`${ ROOT } .origam-chart__legend-item`)
        await expect(legendItems.first()).toBeVisible()
        await legendItems.first().click()

        await expect(tiles).toHaveCount(9, { timeout: 4000 })
        await expect(legendItems.first()).toHaveClass(/origam-chart__legend-item--hidden/, { timeout: 4000 })
    })

    test('re-clicking the hidden legend item restores all 10 tiles', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        const legendItems = sandbox.locator(`${ ROOT } .origam-chart__legend-item`)
        await expect(tiles).toHaveCount(10, { timeout: 6000 })

        await legendItems.first().click()
        await expect(tiles).toHaveCount(9, { timeout: 4000 })

        await legendItems.first().click()
        await expect(tiles).toHaveCount(10, { timeout: 4000 })
        await expect(legendItems.first()).not.toHaveClass(/origam-chart__legend-item--hidden/)
    })
})

test.describe('OrigamChartTreemap — accessibility', () => {
    test('each tile has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(10, { timeout: 6000 })
        for (let i = 0; i < 10; i++) {
            await expect(tiles.nth(i)).toHaveAttribute('role', 'button')
            expect(await tiles.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each tile is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(10, { timeout: 6000 })
        for (let i = 0; i < 10; i++) {
            await expect(tiles.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })
})

test.describe('OrigamChartTreemap — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartTreemap', { series: [], height: 320, title: 'Empty state', 'data-cy': 'treemap-slot-empty-chart' }, {
            id: 'tree',
            slotTexts: { empty: 'No portfolio data available. Add assets to see the breakdown.' }
        }))
        const empty = sandbox.locator('[data-cy="treemap-slot-empty-chart"] [data-cy="origam-chart-treemap-empty"]')
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No portfolio data')
    })
})

test.describe('OrigamChartTreemap — budget fixture (5 tiles)', () => {
    test('budget fixture renders exactly 5 tiles', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartTreemap', { series: FIXTURE_BUDGET, height: 360, title: 'Click a tile', 'data-cy': 'treemap-emit-point-click-chart' }, { id: 'tree' }))
        await expect(sandbox.locator('[data-cy="treemap-emit-point-click-chart"] rect[data-cy^="origam-chart-treemap-tile-"]')).toHaveCount(5, { timeout: 6000 })
    })
})
