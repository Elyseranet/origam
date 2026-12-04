import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartStreamgraph — migrated from `e2e/chart-streamgraph.spec.ts`
 * (#1727, L1). `selectHstOption` → `setProps` on the mounted instance;
 * Events tab → bench emit log; the scoped `#tooltip` slot goes through
 * `test:ChartStreamgraphTooltipSlot`. The three « colorScheme » tests were
 * `test.fixme` in Histoire (no control set colorScheme) and stay `test.fixme`.
 */
const FIXTURE_MUSIC_CATEGORIES = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]
const FIXTURE_MUSIC = [
    {
        name: 'Pop',
        data: [420, 480, 510, 460, 440, 490, 530, 560, 520, 480, 460, 500],
        color: 'primary'
    },
    {
        name: 'Rock',
        data: [320, 300, 280, 310, 350, 370, 360, 340, 380, 400, 420, 390],
        color: 'danger'
    },
    {
        name: 'Hip-Hop',
        data: [260, 310, 380, 420, 400, 380, 350, 330, 310, 340, 360, 390],
        color: 'warning'
    },
    {
        name: 'Electronic',
        data: [180, 200, 220, 190, 210, 260, 300, 340, 310, 280, 250, 230],
        color: 'info'
    },
    {
        name: 'Jazz',
        data: [90, 80, 75, 85, 95, 100, 88, 92, 110, 120, 130, 115],
        color: 'success'
    }
]
const FIXTURE_TECH_CATEGORIES = ['Q1 24', 'Q2 24', 'Q3 24', 'Q4 24', 'Q1 25', 'Q2 25', 'Q3 25', 'Q4 25']
const FIXTURE_TECH = [
    {
        name: 'Vue',
        data: [280, 310, 340, 370, 400, 420, 440, 460],
        color: 'success'
    },
    {
        name: 'React',
        data: [620, 600, 580, 560, 540, 520, 500, 490],
        color: 'info'
    },
    {
        name: 'Svelte',
        data: [60, 80, 110, 140, 170, 200, 230, 260],
        color: 'warning'
    },
    {
        name: 'Angular',
        data: [380, 360, 340, 310, 280, 260, 240, 220],
        color: 'danger'
    }
]

const ROOT = '[data-cy="origam-chart-streamgraph"]'
const SVG = '[data-cy="origam-chart-streamgraph-svg"]'
const RIBBONS = `${ ROOT } .origam-chart-streamgraph__ribbon`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartStreamgraph', {
    series: FIXTURE_MUSIC, categories: FIXTURE_MUSIC_CATEGORIES, offsetMode: 'wiggle', smoothing: 'curve', height: 400, animated: true,
    showLegend: true, showTooltip: true, showAxis: true, showGrid: false, legendPosition: 'bottom',
    title: 'Music Genre Listens', subtitle: '12 months, 5 genres'
}, { id: 'stream' })

/** Variant « Design » (its init-state). */
const DESIGN = instance('OrigamChartStreamgraph', {
    series: FIXTURE_MUSIC, categories: FIXTURE_MUSIC_CATEGORIES, offsetMode: 'wiggle', smoothing: 'curve', legendPosition: 'bottom',
    showAxis: true, showGrid: false, animated: false, height: 400
}, { id: 'stream' })

test.describe('OrigamChartStreamgraph — Default variant', () => {
    test('renders the SVG with at least one ribbon', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(SVG).first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator(`${ SVG } .origam-chart-streamgraph__ribbon`)).not.toHaveCount(0)
    })

    test('renders 5 ribbons for the music fixture (5 series)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(SVG).first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator(`${ SVG } .origam-chart-streamgraph__ribbon`)).toHaveCount(5)
    })

    test('each ribbon has a non-empty d attribute (path data)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const ribbon = sandbox.locator('[data-cy="origam-chart-streamgraph-ribbon-0"]').first()
        await expect(ribbon).toBeVisible({ timeout: 8000 })

        const d = await ribbon.getAttribute('d')
        expect(d).toBeTruthy()
        expect(d!.length).toBeGreaterThan(10)
    })

    test('each ribbon has an inline fill style (not a fill attribute)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const ribbon = sandbox.locator('[data-cy="origam-chart-streamgraph-ribbon-0"]').first()
        await expect(ribbon).toBeVisible({ timeout: 8000 })

        expect(await ribbon.getAttribute('style')).toMatch(/fill\s*:/)
        expect(await ribbon.getAttribute('fill')).toBeNull()
    })

    test('SVG title element contains chart title text', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const titleEl = sandbox.locator(`${ SVG } title`).first()
        await expect(titleEl).toBeAttached({ timeout: 8000 })

        expect(await titleEl.textContent()).toBeTruthy()
    })

    test('legend renders with 5 items for 5 series', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(SVG).first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-chart__legend-item')).toHaveCount(5)
    })

    test('ribbons are keyboard focusable (tabindex=0)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const ribbon = sandbox.locator('[data-cy="origam-chart-streamgraph-ribbon-0"]').first()
        await expect(ribbon).toBeVisible({ timeout: 8000 })

        expect(await ribbon.getAttribute('tabindex')).toBe('0')
    })

    test('ribbons have role=button for accessibility', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const ribbon = sandbox.locator('[data-cy="origam-chart-streamgraph-ribbon-0"]').first()
        await expect(ribbon).toBeVisible({ timeout: 8000 })

        await expect(ribbon).toHaveAttribute('role', 'button')
    })
})

test.describe('OrigamChartStreamgraph — Design Variant offsetMode control', () => {
    test('cycles through all four offset modes without error', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })

        for (const offsetMode of ['wiggle', 'silhouette', 'expand', 'zero']) {
            await setProps(page, 'stream', { offsetMode })
            await expect(sandbox.locator(RIBBONS)).not.toHaveCount(0)
        }
    })

    test('wiggle and zero path data differ (different baselines)', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const ribbon = sandbox.locator(RIBBONS).first()

        await setProps(page, 'stream', { offsetMode: 'wiggle' })
        await expect(ribbon).toBeVisible({ timeout: 8000 })
        const wiggleD = await ribbon.getAttribute('d')

        await setProps(page, 'stream', { offsetMode: 'zero' })
        await expect.poll(() => ribbon.getAttribute('d'), { timeout: 6000 }).not.toBe(wiggleD)
    })
})

test.describe('OrigamChartStreamgraph — Design Variant smoothing control', () => {
    test('none and curve path data differ (C vs L commands)', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const ribbon = sandbox.locator(RIBBONS).first()

        await setProps(page, 'stream', { smoothing: 'none' })
        await expect(ribbon).toBeVisible({ timeout: 8000 })
        await expect.poll(async () => (await ribbon.getAttribute('d')) ?? '', { timeout: 6000 }).not.toMatch(/C\s/)
        const noneD = await ribbon.getAttribute('d')

        await setProps(page, 'stream', { smoothing: 'curve' })
        // curve path uses C (cubic bezier) commands; none uses only L (line-to)
        await expect.poll(async () => (await ribbon.getAttribute('d')) ?? '', { timeout: 6000 }).toMatch(/C\s/)
        const curveD = await ribbon.getAttribute('d')

        expect(noneD).not.toBeNull()
        expect(curveD).not.toBeNull()
        expect(curveD).toMatch(/C\s/)
        expect(noneD).not.toMatch(/C\s/)
    })
})

test.describe('OrigamChartStreamgraph — Prop colorScheme [REMOVED FROM STORY]', () => {
    test('renders 3 charts in the colorScheme variant', () => {
        test.fixme(true, 'No control anywhere in the story sets colorScheme — nothing to port from Histoire (see e2e/chart-streamgraph.spec.ts history)')
    })

    test('warm chart first ribbon has warm fill color', () => {
        test.fixme(true, 'No control anywhere in the story sets colorScheme — nothing to port from Histoire (see e2e/chart-streamgraph.spec.ts history)')
    })

    test('default and warm charts have different ribbon fill colors', () => {
        test.fixme(true, 'No control anywhere in the story sets colorScheme — nothing to port from Histoire (see e2e/chart-streamgraph.spec.ts history)')
    })
})

test.describe('OrigamChartStreamgraph — Slot tooltip', () => {
    test('custom tooltip slot renders on ribbon hover', async ({ page }) => {
        const sandbox = await openBench(page, instance('test:ChartStreamgraphTooltipSlot', {}, { id: 'stream-tip' }))
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })

        await sandbox.locator(RIBBONS).first().hover()

        await expect(sandbox.locator('.custom-tooltip')).toBeVisible()
    })

    test('custom tooltip shows all series rows on hover', async ({ page }) => {
        const sandbox = await openBench(page, instance('test:ChartStreamgraphTooltipSlot', {}, { id: 'stream-tip' }))
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })

        // Hovering a ribbon sets hoveredSeriesIndex (onRibbonEnter) and hoveredXIndex (onSvgMouseMove): both must be set for the tooltip.
        await sandbox.locator(RIBBONS).first().hover()

        await expect(sandbox.locator('.custom-tooltip__row')).not.toHaveCount(0)
    })
})

test.describe('OrigamChartStreamgraph — Slot empty', () => {
    const EMPTY = instance('OrigamChartStreamgraph', { series: [], categories: [], height: 320, title: 'Empty state' }, {
        id: 'stream',
        children: { empty: [instance('html:div', { class: 'custom-empty' }, { id: 'empty', slotContent: 'No streaming data available for this period.' })] }
    })

    test('renders the custom empty slot when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.custom-empty')).toBeVisible()
    })

    test('no ribbon paths are rendered when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.custom-empty')).toBeVisible()
        await expect(sandbox.locator(RIBBONS)).toHaveCount(0)
    })
})

test.describe('OrigamChartStreamgraph — Emit point-click', () => {
    const EVENTS = instance('OrigamChartStreamgraph', { series: FIXTURE_TECH, categories: FIXTURE_TECH_CATEGORIES, height: 340, title: 'Click a ribbon' }, { id: 'stream' })

    test('clicking a ribbon fires point-click and logs to pre', async ({ page }) => {
        const sandbox = await openBench(page, EVENTS)
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })

        await sandbox.locator(RIBBONS).first().click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })

    test('keyboard Enter on a ribbon fires point-click', async ({ page }) => {
        // #426: `onRibbonActivate` used to go through `hoveredPoint` (set by mousemove only), so the keyboard emit was swallowed.
        const sandbox = await openBench(page, EVENTS)
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })

        const ribbon = sandbox.locator(RIBBONS).first()
        await ribbon.focus()
        await ribbon.press('Enter')

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })

    test('legend toggle fires series-toggle event', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartStreamgraph', {
            series: FIXTURE_MUSIC, categories: FIXTURE_MUSIC_CATEGORIES, height: 340, title: 'Toggle a series via the legend'
        }, { id: 'stream' }))
        await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })

        await sandbox.locator('.origam-chart__legend-item').first().click()

        await expect(benchEvents(page).first()).toContainText('series-toggle', { timeout: 4000 })
    })
})
