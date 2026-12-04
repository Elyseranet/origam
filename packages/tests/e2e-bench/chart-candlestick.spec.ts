import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartCandlestick — migrated from `e2e/chart-candlestick.spec.ts`
 * (#1727, L1). Controls → `setProps` on the mounted instance; Events tab →
 * bench emit log. The Histoire version skipped the custom-hex test for a STORY
 * GAP (no control accepted a raw hex) — a scene passes any value, so it is a
 * real test here.
 */
const CANDLE = '[data-cy="origam-chart-candlestick"]'

const FIXTURE_AAPL = [
    {
        name: 'AAPL',
        data: [
            { date: 'May 1',  open: 150.20, high: 153.80, low: 149.50, close: 152.90 },
            { date: 'May 2',  open: 152.90, high: 155.40, low: 151.20, close: 151.60 },
            { date: 'May 5',  open: 151.60, high: 154.20, low: 150.80, close: 153.70 },
            { date: 'May 6',  open: 153.70, high: 157.30, low: 153.10, close: 156.80 },
            { date: 'May 7',  open: 156.80, high: 158.90, low: 154.60, close: 155.20 },
            { date: 'May 8',  open: 155.20, high: 157.00, low: 153.40, close: 154.10 },
            { date: 'May 9',  open: 154.10, high: 156.50, low: 152.70, close: 155.90 },
            { date: 'May 12', open: 155.90, high: 159.80, low: 155.30, close: 158.40 },
            { date: 'May 13', open: 158.40, high: 161.20, low: 157.90, close: 160.10 },
            { date: 'May 14', open: 160.10, high: 162.50, low: 158.60, close: 159.30 },
            { date: 'May 15', open: 159.30, high: 162.00, low: 158.00, close: 161.70 },
            { date: 'May 16', open: 161.70, high: 164.30, low: 160.40, close: 163.50 },
            { date: 'May 19', open: 163.50, high: 166.20, low: 162.10, close: 162.80 },
            { date: 'May 20', open: 162.80, high: 165.40, low: 161.90, close: 164.90 }
        ]
    }
]
const FIXTURE_BTC = [
    {
        name: 'BTC/USD',
        data: [
            { date: 'Apr 1',  open: 45000, high: 46800, low: 44200, close: 46200 },
            { date: 'Apr 2',  open: 46200, high: 48100, low: 45500, close: 47500 },
            { date: 'Apr 3',  open: 47500, high: 49300, low: 46100, close: 45800 },
            { date: 'Apr 4',  open: 45800, high: 47600, low: 44800, close: 46900 },
            { date: 'Apr 5',  open: 46900, high: 50200, low: 46400, close: 49800 },
            { date: 'Apr 6',  open: 49800, high: 51500, low: 48200, close: 48600 },
            { date: 'Apr 7',  open: 48600, high: 50800, low: 47300, close: 50100 },
            { date: 'Apr 8',  open: 50100, high: 52600, low: 49500, close: 51800 },
            { date: 'Apr 9',  open: 51800, high: 53200, low: 49800, close: 50200 },
            { date: 'Apr 10', open: 50200, high: 52000, low: 48600, close: 51500 },
            { date: 'Apr 11', open: 51500, high: 54800, low: 50900, close: 54200 },
            { date: 'Apr 12', open: 54200, high: 56100, low: 52800, close: 53400 },
            { date: 'Apr 13', open: 53400, high: 55600, low: 52100, close: 54900 },
            { date: 'Apr 14', open: 54900, high: 57200, low: 54100, close: 56800 },
            { date: 'Apr 15', open: 56800, high: 58400, low: 55200, close: 55600 },
            { date: 'Apr 16', open: 55600, high: 57900, low: 54300, close: 57100 },
            { date: 'Apr 17', open: 57100, high: 59800, low: 56400, close: 59200 },
            { date: 'Apr 18', open: 59200, high: 61500, low: 57800, close: 58400 },
            { date: 'Apr 19', open: 58400, high: 60200, low: 56800, close: 59700 },
            { date: 'Apr 20', open: 59700, high: 62300, low: 58900, close: 61800 },
            { date: 'Apr 21', open: 61800, high: 63500, low: 60200, close: 60600 },
            { date: 'Apr 22', open: 60600, high: 62800, low: 59400, close: 62100 },
            { date: 'Apr 23', open: 62100, high: 64200, low: 61300, close: 63500 },
            { date: 'Apr 24', open: 63500, high: 65800, low: 62400, close: 64900 },
            { date: 'Apr 25', open: 64900, high: 67200, low: 63800, close: 63200 },
            { date: 'Apr 26', open: 63200, high: 65500, low: 62000, close: 64600 },
            { date: 'Apr 27', open: 64600, high: 66900, low: 63700, close: 66200 },
            { date: 'Apr 28', open: 66200, high: 68500, low: 65100, close: 65400 },
            { date: 'Apr 29', open: 65400, high: 67800, low: 64300, close: 67000 },
            { date: 'Apr 30', open: 67000, high: 69400, low: 66200, close: 52000 }
        ]
    }
]

/** Variants « Default » / « Design » (animation off: widths are read right after a prop change). */
const DEFAULT = instance('OrigamChartCandlestick', {
    series: FIXTURE_AAPL, height: 400, bullishColor: 'success', bearishColor: 'danger',
    candleWidth: 0.6, wickWidth: 1, showGrid: true, showAxis: true, showTooltip: true,
    title: 'AAPL — 14 trading days', subtitle: 'Prices in USD'
}, { id: 'candle' })
const STATIC = instance('OrigamChartCandlestick', { ...DEFAULT.props, animated: false }, { id: 'candle' })

test.describe('OrigamChartCandlestick — Default (AAPL 14 days)', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(CANDLE).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ CANDLE } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders exactly 14 candles for AAPL fixture', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator('[data-cy^="origam-chart-candlestick-candle-"]')).toHaveCount(14, { timeout: 6000 })
    })

    test('each candle has a wick line and a body rect', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const candles = sandbox.locator('[data-cy^="origam-chart-candlestick-candle-"]')
        await expect(candles).toHaveCount(14, { timeout: 6000 })

        for (let i = 0; i < 14; i++) {
            await expect(sandbox.locator(`[data-cy="origam-chart-candlestick-wick-${ i }"]`)).toBeAttached()
            await expect(sandbox.locator(`[data-cy="origam-chart-candlestick-body-${ i }"]`)).toBeAttached()
        }
    })
})

test.describe('OrigamChartCandlestick — bullish / bearish colours', () => {
    test('bullish and bearish candles have distinct fill colours (default intents)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const bullishCandles = sandbox.locator(`${ CANDLE } .origam-chart-candlestick__candle--bullish`)
        const bearishCandles = sandbox.locator(`${ CANDLE } .origam-chart-candlestick__candle--bearish`)

        await expect(bullishCandles.first()).toBeVisible({ timeout: 6000 })
        await expect(bearishCandles.first()).toBeVisible({ timeout: 6000 })

        const bullishCount = await bullishCandles.count()
        const bearishCount = await bearishCandles.count()
        expect(bullishCount).toBeGreaterThan(0)
        expect(bearishCount).toBeGreaterThan(0)
        expect(bullishCount + bearishCount).toBe(14)
    })

    test('custom hex colours produce distinct body fill inline styles', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartCandlestick', { ...STATIC.props, bullishColor: '#00aa11', bearishColor: '#aa0011' }, { id: 'candle' }))
        // AAPL candle 0 closes above its open (bullish), candle 1 below (bearish)
        const bullish = sandbox.locator('[data-cy="origam-chart-candlestick-body-0"]')
        const bearish = sandbox.locator('[data-cy="origam-chart-candlestick-body-1"]')
        await expect(bullish).toBeVisible({ timeout: 6000 })

        const bullishStyle = (await bullish.getAttribute('style')) ?? ''
        const bearishStyle = (await bearish.getAttribute('style')) ?? ''
        expect(bullishStyle).not.toBe(bearishStyle)
        expect(bullishStyle.toLowerCase()).toMatch(/#00aa11|rgb\(0,\s*170,\s*17\)/)
        expect(bearishStyle.toLowerCase()).toMatch(/#aa0011|rgb\(170,\s*0,\s*17\)/)
    })
})

test.describe('OrigamChartCandlestick — candleWidth', () => {
    test('slim (0.3) body is narrower than wide (0.9) body', async ({ page }) => {
        const sandbox = await openBench(page, STATIC)
        const body = sandbox.locator(`${ CANDLE } [data-cy="origam-chart-candlestick-body-0"]`)

        await setProps(page, 'candle', { candleWidth: 0.3 })
        await expect(body).toBeVisible({ timeout: 6000 })
        const slimW = parseFloat((await body.getAttribute('width'))!)

        await setProps(page, 'candle', { candleWidth: 0.9 })
        await expect.poll(async () => parseFloat((await body.getAttribute('width'))!), { timeout: 6000 }).toBeGreaterThan(slimW)
    })
})

test.describe('OrigamChartCandlestick — wickWidth', () => {
    test('thick wick has a greater stroke-width attribute than thin wick', async ({ page }) => {
        const sandbox = await openBench(page, STATIC)
        const wick = sandbox.locator(`${ CANDLE } [data-cy="origam-chart-candlestick-wick-0"]`)

        await setProps(page, 'candle', { wickWidth: 0.5 })
        await expect.poll(async () => parseFloat((await wick.getAttribute('stroke-width')) ?? '0'), { timeout: 6000 }).toBe(0.5)
        const thinSW = parseFloat((await wick.getAttribute('stroke-width'))!)

        await setProps(page, 'candle', { wickWidth: 2 })
        await expect.poll(async () => parseFloat((await wick.getAttribute('stroke-width')) ?? '0'), { timeout: 6000 }).toBeGreaterThan(thinSW)
    })
})

test.describe('OrigamChartCandlestick — accessibility', () => {
    test('each candle has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const candles = sandbox.locator('[data-cy^="origam-chart-candlestick-candle-"]')
        await expect(candles).toHaveCount(14, { timeout: 6000 })
        for (let i = 0; i < 14; i++) {
            await expect(candles.nth(i)).toHaveAttribute('role', 'button')
            const label = await candles.nth(i).getAttribute('aria-label')
            expect(label).toBeTruthy()
            expect(label).toMatch(/bullish|bearish/)
        }
    })

    test('each candle is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const candles = sandbox.locator('[data-cy^="origam-chart-candlestick-candle-"]')
        await expect(candles).toHaveCount(14, { timeout: 6000 })
        for (let i = 0; i < 14; i++) {
            await expect(candles.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })

    test('aria-label contains bearish for at least one candle', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const bearish = sandbox.locator('[data-cy^="origam-chart-candlestick-candle-"][aria-label*="bearish"]')
        await expect(bearish.first()).toBeAttached({ timeout: 6000 })
        expect(await bearish.count()).toBeGreaterThan(0)
    })
})

test.describe('OrigamChartCandlestick — empty state', () => {
    const EMPTY = instance('OrigamChartCandlestick', { series: [], height: 320, title: 'Empty state', 'data-cy': 'candlestick-slot-empty-chart' }, {
        id: 'candle',
        slotTexts: { empty: 'No market data' }
    })

    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        const empty = sandbox.locator('[data-cy="candlestick-slot-empty-chart"] [data-cy="origam-chart-candlestick-empty"]')
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No market data')
    })

    test('no candles render in the empty state', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        await expect(sandbox.locator('[data-cy="candlestick-slot-empty-chart"] [data-cy="origam-chart-candlestick-empty"]')).toBeVisible({ timeout: 6000 })
        await expect(sandbox.locator('[data-cy="candlestick-slot-empty-chart"] [data-cy^="origam-chart-candlestick-candle-"]')).toHaveCount(0, { timeout: 4000 })
    })
})

test.describe('OrigamChartCandlestick — point-click emit', () => {
    test('clicking a candle appends a line to the log', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartCandlestick', { series: FIXTURE_AAPL, height: 360, title: 'Click a candle' }, { id: 'candle' }))
        await sandbox.locator('[data-cy="origam-chart-candlestick-candle-0"]').click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChartCandlestick — BTC fixture (30 days)', () => {
    test('slot tooltip variant renders 30 candles for BTC fixture', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartCandlestick', { series: FIXTURE_BTC, height: 360, title: 'BTC/USD — custom tooltip' }, { id: 'candle' }))
        await expect(sandbox.locator('[data-cy^="origam-chart-candlestick-candle-"]')).toHaveCount(30, { timeout: 6000 })
    })
})
