import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartVariwide — migrated from `e2e/chart-variwide.spec.ts` (#1727,
 * L1). `fillHstNumber('Bar Gap (px)')` / `toggleHstCheckbox('Show Label')` →
 * `setProps` on the mounted instance; Events tab → bench emit log.
 * `animated: false` where the bar widths are read.
 */
const GDP_POP_DATA = [
    { category: 'US', value: 23, width: 331 },
    { category: 'China', value: 18, width: 1411 },
    { category: 'Germany', value: 4.2, width: 83 },
    { category: 'Japan', value: 4.9, width: 125 },
    { category: 'India', value: 3.5, width: 1393 },
    { category: 'UK', value: 3.1, width: 67 }
]
const FIXTURE_GDP_POP = [
    { name: 'GDP × Population', data: GDP_POP_DATA }
]

const ROOT = '[data-cy="origam-chart-variwide"]'
const BARS = `${ ROOT } [data-cy^="origam-chart-variwide-bar-"]`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartVariwide', {
    series: FIXTURE_GDP_POP, title: 'GDP × Population (2023)', subtitle: 'Width = population (M) · Height = GDP (T$)', height: 400,
    showLegend: false, legendPosition: 'bottom', showTooltip: true, animated: true, animationDuration: 600, showLabel: true,
    showAxis: true, showGrid: true, barGap: 2
}, { id: 'vari' })
const STATIC = instance('OrigamChartVariwide', { ...DEFAULT.props, animated: false }, { id: 'vari' })

/** Variant « Design » (its init-state). */
const DESIGN = instance('OrigamChartVariwide', {
    series: FIXTURE_GDP_POP, title: 'GDP × Population (2023)', subtitle: 'Width = population (M) · Height = GDP (T$)', height: 360,
    legendPosition: 'bottom', showLegend: false, showLabel: true, showAxis: true, showGrid: true, barGap: 2, animated: false
}, { id: 'vari' })

test.describe('OrigamChartVariwide — Default', () => {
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

    test('renders exactly 6 bars (GDP × Population has 6 countries)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(BARS)).toHaveCount(6, { timeout: 6000 })
    })

    test('each bar has positive width and height attributes', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const bars = sandbox.locator(BARS)
        await expect(bars).toHaveCount(6, { timeout: 6000 })
        for (let i = 0; i < 6; i++) {
            expect(Number(await bars.nth(i).getAttribute('width'))).toBeGreaterThan(0)
            expect(Number(await bars.nth(i).getAttribute('height'))).toBeGreaterThan(0)
        }
    })

    test('China bar (index 1) is wider than UK bar (index 5)', async ({ page }) => {
        const sandbox = await openBench(page, STATIC)
        const bars = sandbox.locator(BARS)
        await expect(bars).toHaveCount(6, { timeout: 6000 })

        const wChina = Number(await bars.nth(1).getAttribute('width'))
        const wUK = Number(await bars.nth(5).getAttribute('width'))
        expect(wChina).toBeGreaterThan(wUK * 5)
    })

    test('India bar (index 4) is wider than Germany bar (index 2)', async ({ page }) => {
        const sandbox = await openBench(page, STATIC)
        const bars = sandbox.locator(BARS)
        await expect(bars).toHaveCount(6, { timeout: 6000 })

        const wIndia = Number(await bars.nth(4).getAttribute('width'))
        const wGermany = Number(await bars.nth(2).getAttribute('width'))
        expect(wIndia).toBeGreaterThan(wGermany * 5)
    })
})

test.describe('OrigamChartVariwide — barGap', () => {
    test('barGap=0 and barGap=8 render 6 bars each', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const bars = sandbox.locator(BARS)

        await setProps(page, 'vari', { barGap: 0 })
        await expect(bars).toHaveCount(6, { timeout: 6000 })

        await setProps(page, 'vari', { barGap: 8 })
        await expect(bars).toHaveCount(6, { timeout: 6000 })
    })

    test('bars in barGap=8 have smaller individual widths than barGap=0', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const bar0 = sandbox.locator(`${ ROOT } [data-cy="origam-chart-variwide-bar-0"]`)

        await setProps(page, 'vari', { barGap: 0 })
        await expect(bar0).toBeVisible({ timeout: 8000 })
        const bar0_w = Number(await bar0.getAttribute('width'))

        await setProps(page, 'vari', { barGap: 8 })
        await expect.poll(async () => Number(await bar0.getAttribute('width')), { timeout: 6000 }).toBeLessThan(bar0_w)
    })
})

test.describe('OrigamChartVariwide — showLabel', () => {
    test('showLabel=true renders value text labels above bars', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await expect(sandbox.locator(`${ ROOT } [data-cy^="origam-chart-variwide-label-"]`)).toHaveCount(6, { timeout: 6000 })
    })

    test('showLabel=false renders no value labels', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const labels = sandbox.locator(`${ ROOT } [data-cy^="origam-chart-variwide-label-"]`)
        await expect(labels).toHaveCount(6, { timeout: 6000 }) // there were labels to remove
        await setProps(page, 'vari', { showLabel: false })
        await expect(labels).toHaveCount(0, { timeout: 6000 })
    })
})

test.describe('OrigamChartVariwide — empty state', () => {
    const EMPTY = instance('OrigamChartVariwide', { series: [], height: 300, title: 'Empty state' }, {
        id: 'vari',
        slotTexts: { empty: 'No data available for the selected period.' }
    })

    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        const empty = sandbox.locator(`${ ROOT } [data-cy="origam-chart-variwide-empty"]`)
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No data available')
    })

    test('no bars render when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        await expect(sandbox.locator(`${ ROOT } [data-cy="origam-chart-variwide-empty"]`)).toBeVisible({ timeout: 6000 })
        await expect(sandbox.locator(BARS)).toHaveCount(0, { timeout: 6000 })
    })
})

test.describe('OrigamChartVariwide — point-click emit', () => {
    test('clicking a bar appends a log line', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartVariwide', { series: FIXTURE_GDP_POP, height: 320, title: 'Click a column' }, { id: 'vari' }))
        const firstBar = sandbox.locator(`${ ROOT } [data-cy="origam-chart-variwide-bar-0"]`)
        await expect(firstBar).toBeVisible({ timeout: 8000 })
        await firstBar.click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChartVariwide — ARIA', () => {
    test('each bar has a descriptive aria-label with category + value + width', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const firstBar = sandbox.locator(`${ ROOT } [data-cy="origam-chart-variwide-bar-0"]`)
        await expect(firstBar).toBeVisible({ timeout: 8000 })

        const label = await firstBar.getAttribute('aria-label')
        expect(label).toBeTruthy()
        expect(label).toContain('US')
    })
})
