import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartHoneycomb — migrated from `e2e/chart-honeycomb.spec.ts`
 * (#1727, L1). Controls → `setProps` on the mounted instance. The Histoire
 * version skipped « honeycomb tile-map Variant renders 9 tiles » for a STORY
 * GAP; a scene needs no story fixture, so it is a real test here (the shell
 * dispatching `type=honeycomb` on the 3×3 series).
 *
 * `Design` uses FIXTURE_HEATMAP (12 tiles), `Default` FIXTURE_3X3 (9 tiles).
 */
const CHART = '[data-cy="origam-chart-honeycomb"]'
const TILES = `${ CHART } polygon[data-cy^="origam-chart-honeycomb-tile-"]`

const FIXTURE_3X3 = [
    {
        name: 'Grid 3x3',
        data: [
            { x: 0, y: 0, name: 'A1', color: 'primary' },
            { x: 1, y: 0, name: 'A2', color: 'success' },
            { x: 2, y: 0, name: 'A3', color: 'warning' },
            { x: 0, y: 1, name: 'B1', color: 'danger' },
            { x: 1, y: 1, name: 'B2', color: 'info' },
            { x: 2, y: 1, name: 'B3', color: 'secondary' },
            { x: 0, y: 2, name: 'C1', color: 'ghost' },
            { x: 1, y: 2, name: 'C2', color: 'primary' },
            { x: 2, y: 2, name: 'C3', color: 'success' }
        ]
    }
]
const FIXTURE_HEATMAP = [
    {
        name: 'Heatmap',
        data: [
            { x: 0, y: 0, name: 'T1', value: 10 },
            { x: 1, y: 0, name: 'T2', value: 25 },
            { x: 2, y: 0, name: 'T3', value: 40 },
            { x: 3, y: 0, name: 'T4', value: 55 },
            { x: 0, y: 1, name: 'T5', value: 20 },
            { x: 1, y: 1, name: 'T6', value: 60 },
            { x: 2, y: 1, name: 'T7', value: 80 },
            { x: 3, y: 1, name: 'T8', value: 35 },
            { x: 0, y: 2, name: 'T9', value: 90 },
            { x: 1, y: 2, name: 'T10', value: 45 },
            { x: 2, y: 2, name: 'T11', value: 15 },
            { x: 3, y: 2, name: 'T12', value: 70 }
        ]
    }
]
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartHoneycomb', {
    orientation: 'pointy-top', colorMode: 'categorical', showLabel: true, showLegend: true, legendPosition: 'bottom',
    showTooltip: true, animated: true, tileSize: 30, tileGap: 2, series: FIXTURE_3X3, height: 400, title: 'Hex tile grid', subtitle: '3×3 categorical'
}, { id: 'hex' })

/** Variant « Design » — `heatmapColorRange` only when the mode is `heatmap`, like the story's template. */
const design = (colorMode: string) => instance('OrigamChartHoneycomb', {
    orientation: 'pointy-top', colorMode, heatmapColorRange: colorMode === 'heatmap' ? ['info', 'danger'] : undefined,
    tileSize: 30, tileGap: 2, series: FIXTURE_HEATMAP, height: 360, title: 'Hex tile grid', subtitle: '3×3 categorical', showLabel: true
}, { id: 'hex' })

test.describe('OrigamChartHoneycomb — Default', () => {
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

    test('renders exactly 9 tiles for the 3×3 fixture', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(TILES)).toHaveCount(9, { timeout: 8000 })
    })

    test('each tile polygon has a non-empty points attribute', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(9, { timeout: 6000 })
        for (let i = 0; i < 9; i++) {
            const pts = await tiles.nth(i).getAttribute('points')
            expect(pts).toBeTruthy()
            expect(pts!.includes(',')).toBe(true)
        }
    })
})

test.describe('OrigamChartHoneycomb — accessibility', () => {
    test('each tile has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(9, { timeout: 6000 })
        for (let i = 0; i < 9; i++) {
            await expect(tiles.nth(i)).toHaveAttribute('role', 'button')
            expect(await tiles.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each tile is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(9, { timeout: 6000 })
        for (let i = 0; i < 9; i++) {
            await expect(tiles.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })
})

test.describe('OrigamChartHoneycomb — orientation variant', () => {
    test('pointy-top and flat-top both render 12 tiles', async ({ page }) => {
        const sandbox = await openBench(page, design('categorical'))
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(12, { timeout: 8000 })

        await setProps(page, 'hex', { orientation: 'flat-top' })
        await expect(tiles).toHaveCount(12, { timeout: 8000 })
    })

    test('pointy-top and flat-top tile bounding boxes differ', async ({ page }) => {
        const sandbox = await openBench(page, design('categorical'))
        const tile0 = sandbox.locator(`${ CHART } polygon[data-cy="origam-chart-honeycomb-tile-0"]`)
        await expect(tile0).toBeAttached({ timeout: 6000 })
        const pointyPoints = await tile0.getAttribute('points')

        await setProps(page, 'hex', { orientation: 'flat-top' })
        await expect.poll(() => tile0.getAttribute('points'), { timeout: 6000 }).not.toBe(pointyPoints)
        expect(pointyPoints).toBeTruthy()
        expect(await tile0.getAttribute('points')).toBeTruthy()
    })
})

test.describe('OrigamChartHoneycomb — colorMode variant', () => {
    test('categorical and heatmap both render tiles', async ({ page }) => {
        const sandbox = await openBench(page, design('categorical'))
        const tiles = sandbox.locator(TILES)
        await expect(tiles).toHaveCount(12, { timeout: 8000 })

        await setProps(page, 'hex', { colorMode: 'heatmap', heatmapColorRange: ['info', 'danger'] })
        await expect(tiles).toHaveCount(12, { timeout: 8000 })
    })

    test('at least 2 tiles have distinct style fill values (categorical)', async ({ page }) => {
        const sandbox = await openBench(page, design('categorical'))
        const tiles = sandbox.locator(TILES)
        await expect(tiles.first()).toBeAttached({ timeout: 6000 })
        const count = await tiles.count()
        expect(count).toBeGreaterThanOrEqual(2)

        const fills = new Set<string>()
        for (let i = 0; i < Math.min(count, 6); i++) {
            const style = await tiles.nth(i).getAttribute('style')
            if (style) fills.add(style)
        }
        expect(fills.size).toBeGreaterThanOrEqual(2)
    })
})

test.describe('OrigamChartHoneycomb — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartHoneycomb', { series: [], height: 320, title: 'Empty state' }, {
            id: 'hex',
            slotTexts: { empty: 'No hex tile data available for this period.' }
        }))
        const empty = sandbox.locator(`${ CHART } [data-cy="origam-chart-honeycomb-empty"]`)
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No hex tile data')
    })
})

test.describe('OrigamChart shell — honeycomb dispatch', () => {
    test('OrigamChart dispatches type=honeycomb and renders tiles', async ({ page }) => {
        // Variant « Design » of the generic shell, its single « Type » control switched to honeycomb.
        const sandbox = await openBench(page, instance('OrigamChart', { type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: 320, title: 'Monthly sales', subtitle: '2025 vs 2026' }, { id: 'shell' }))
        await expect(sandbox.locator('[data-cy^="origam-chart-honeycomb-tile-"]')).toHaveCount(0) // not honeycomb before the switch
        await setProps(page, 'shell', { type: 'honeycomb' })

        const tiles = sandbox.locator('polygon[data-cy^="origam-chart-honeycomb-tile-"]')
        await expect(tiles.first()).toBeAttached({ timeout: 8000 })
        expect(await tiles.count()).toBeGreaterThan(0)
    })

    test('honeycomb tile-map Variant renders 9 tiles', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChart', { type: 'honeycomb', series: FIXTURE_3X3, height: 360 }, { id: 'shell' }))
        await expect(sandbox.locator('polygon[data-cy^="origam-chart-honeycomb-tile-"]')).toHaveCount(9, { timeout: 8000 })
    })
})
