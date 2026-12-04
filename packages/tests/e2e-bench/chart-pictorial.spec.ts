import { expect, test } from '@playwright/test'
import {
    PICTORIAL_ICON_DOLLAR,
    PICTORIAL_ICON_HEART,
    PICTORIAL_ICON_PERSON,
    PICTORIAL_ICON_STAR
} from '../../ds/src/consts/Chart/chart-pictorial.const'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartPictorial — migrated from `e2e/chart-pictorial.spec.ts`
 * (#1727, L1). Controls (`Icon`, `Direction`, `Icons Per Unit`) → `setProps`
 * on the mounted instance; Events tab → bench emit log. The `Icon` options of
 * the story are the `PICTORIAL_ICON_*` constants of the DS, imported from source.
 */
const FIXTURE_BEER_CATEGORIES = [
    'Czech Republic',
    'Austria',
    'Germany',
    'Poland',
    'Ireland',
    'Romania',
    'Spain',
    'Belgium'
]
const FIXTURE_BEER = [
    { name: 'Litres per capita', data: [188, 107, 99, 98, 91, 88, 79, 71] }
]
const FIXTURE_SATISFACTION_CATEGORIES = ['Promoters', 'Passives', 'Detractors']
const FIXTURE_SATISFACTION = [
    { name: 'Satisfaction', data: [65, 25, 10] }
]

const CHART = '[data-cy="origam-chart-pictorial"]'
const PLAYGROUND = '[data-cy="pictorial-playground-chart"]'
const COLS = `${ PLAYGROUND } [data-cy^="origam-chart-pictorial-col-"]`

/** Variant « Default » (FIXTURE_BEER, 8 categories, mode fill; the chart root carries `pictorial-playground-chart`). */
const DEFAULT = instance('OrigamChartPictorial', {
    series: FIXTURE_BEER, categories: FIXTURE_BEER_CATEGORIES, height: '400', animated: true, showLegend: true, showTooltip: true,
    showLabel: true, showAxis: true, legendPosition: 'bottom', direction: 'vertical', iconsPerUnit: 10, mode: 'fill',
    title: 'Beer consumption per capita (litres)', subtitle: 'Top 8 countries', 'data-cy': 'pictorial-playground-chart'
}, { id: 'pic' })

/** Variant « Design » (FIXTURE_SATISFACTION, 3 categories, mode stack). */
const DESIGN = instance('OrigamChartPictorial', {
    series: FIXTURE_SATISFACTION, categories: FIXTURE_SATISFACTION_CATEGORIES, height: '360', mode: 'stack', direction: 'vertical',
    iconsPerUnit: 5, legendPosition: 'bottom', title: 'Customer satisfaction', showLegend: true, showTooltip: true,
    showLabel: true, showAxis: true, animated: true
}, { id: 'pic' })

test.describe('OrigamChartPictorial — Default', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(PLAYGROUND).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ PLAYGROUND } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders exactly 3 column groups (FIXTURE_SATISFACTION has 3 categories)', async ({ page }) => {
        // (title kept from the original) Default uses FIXTURE_BEER: 8 categories, mode="fill" → 8 column groups.
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(COLS)).toHaveCount(8, { timeout: 6000 })
    })

    test('each column group has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const cols = sandbox.locator(COLS)
        await expect(cols).toHaveCount(8, { timeout: 6000 })
        for (let i = 0; i < 8; i++) {
            await expect(cols.nth(i)).toHaveAttribute('role', 'button')
            expect(await cols.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each column group is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const cols = sandbox.locator(COLS)
        await expect(cols).toHaveCount(8, { timeout: 6000 })
        for (let i = 0; i < 8; i++) {
            await expect(cols.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })

    test('background icons (empty) and filled icons both render', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const emptyIcons = sandbox.locator(`${ PLAYGROUND } .origam-chart-pictorial__icon--empty`)
        const filledIcons = sandbox.locator(`${ PLAYGROUND } .origam-chart-pictorial__icon--filled`)
        await expect(emptyIcons.first()).toBeAttached({ timeout: 6000 })
        await expect(filledIcons.first()).toBeAttached({ timeout: 6000 })
        expect(await emptyIcons.count()).toBeGreaterThan(0)
        expect(await filledIcons.count()).toBeGreaterThan(0)
    })

    test('SVG defs contains symbol#origam-chart-pictorial-icon', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(`${ PLAYGROUND } defs symbol#origam-chart-pictorial-icon`)).toHaveCount(1, { timeout: 6000 })
    })
})

test.describe('OrigamChartPictorial — icon variants', () => {
    test('four icon variants all render 3 column groups', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const cols = sandbox.locator(`${ CHART } [data-cy^="origam-chart-pictorial-col-"]`)
        await expect(cols).toHaveCount(3, { timeout: 8000 })

        const iconOf = () => sandbox.locator(`${ CHART } defs symbol#origam-chart-pictorial-icon`).innerHTML()
        const seen = new Set<string>()
        for (const icon of [PICTORIAL_ICON_PERSON, PICTORIAL_ICON_HEART, PICTORIAL_ICON_STAR, PICTORIAL_ICON_DOLLAR]) {
            await setProps(page, 'pic', { icon })
            await expect(cols).toHaveCount(3, { timeout: 8000 })
            await expect.poll(async () => { const html = await iconOf(); return seen.has(html) ? 'stale' : 'new' }, { timeout: 6000 }).toBe('new')
            seen.add(await iconOf())
        }
        expect(seen.size).toBe(4) // each choice drew its own glyph
    })
})

test.describe('OrigamChartPictorial — direction', () => {
    test('vertical and horizontal variants both render 3 columns', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const cols = sandbox.locator(`${ CHART } [data-cy^="origam-chart-pictorial-col-"]`)
        await expect(cols).toHaveCount(3, { timeout: 8000 })

        await setProps(page, 'pic', { direction: 'horizontal' })
        await expect(cols).toHaveCount(3, { timeout: 8000 })
    })
})

test.describe('OrigamChartPictorial — iconsPerUnit', () => {
    // MAX_SLOTS cap (=8): above it the component derives its own step (`maxValue / 8`) and `iconsPerUnit`
    // is ignored, so 1 and 5 give the same count on FIXTURE_SATISFACTION. #426: a DOCUMENTED ceiling, not a bug
    // (dev warning + doc; contract in TU/components/Chart/chart-426-residuals.spec.ts). Kept as `test.fail`
    // exactly like the Histoire original: it turns red the day the ceiling goes away.
    test.fail('iconsPerUnit=1 renders more filled icons than iconsPerUnit=5 for same data', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const filled = sandbox.locator(`${ CHART } .origam-chart-pictorial__icon--filled`)

        await setProps(page, 'pic', { iconsPerUnit: 1 })
        await expect(filled.first()).toBeAttached({ timeout: 6000 })
        const count1 = await filled.count()

        await setProps(page, 'pic', { iconsPerUnit: 5 })
        await expect(filled.first()).toBeAttached({ timeout: 6000 })
        const count5 = await filled.count()

        expect(count1).toBeGreaterThan(count5)
    })
})

test.describe('OrigamChartPictorial — legend toggle', () => {
    test('clicking first legend item hides corresponding column and applies --hidden modifier', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const cols = sandbox.locator(COLS)
        await expect(cols).toHaveCount(8, { timeout: 6000 })

        const legendItems = sandbox.locator(`${ PLAYGROUND } .origam-chart__legend-item`)
        await expect(legendItems.first()).toBeVisible()
        await legendItems.first().click()

        await expect(cols).toHaveCount(0, { timeout: 4000 })
        await expect(legendItems.first()).toHaveClass(/origam-chart__legend-item--hidden/, { timeout: 4000 })
    })

    test('re-clicking hidden legend item restores columns', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const cols = sandbox.locator(COLS)
        const legendItems = sandbox.locator(`${ PLAYGROUND } .origam-chart__legend-item`)
        await expect(cols).toHaveCount(8, { timeout: 6000 })

        await legendItems.first().click()
        await expect(cols).toHaveCount(0)

        await legendItems.first().click()
        await expect(cols).toHaveCount(8)
        await expect(legendItems.first()).not.toHaveClass(/origam-chart__legend-item--hidden/)
    })
})

test.describe('OrigamChartPictorial — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartPictorial', { series: [], categories: [], height: 320, title: 'Empty state', 'data-cy': 'pictorial-slot-empty-chart' }, {
            id: 'pic',
            slotTexts: { empty: 'No satisfaction data available for this period.' }
        }))
        const empty = sandbox.locator('[data-cy="pictorial-slot-empty-chart"] [data-cy="origam-chart-pictorial-empty"]')
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No satisfaction data')
    })
})

test.describe('OrigamChartPictorial — emit', () => {
    test('clicking a column fires point-click and appends to log', async ({ page }) => {
        // the Variant passes its OWN data-cy, which replaces the component's static one on that element
        const sandbox = await openBench(page, instance('OrigamChartPictorial', {
            series: FIXTURE_SATISFACTION, categories: FIXTURE_SATISFACTION_CATEGORIES, iconsPerUnit: 5, height: 360,
            title: 'Click a column', 'data-cy': 'pictorial-emit-point-click-chart'
        }, { id: 'pic' }))

        const col0 = sandbox.locator('[data-cy="pictorial-emit-point-click-chart"] [data-cy="origam-chart-pictorial-col-0"]').first()
        await expect(col0).toBeVisible({ timeout: 8000 })
        // `.dispatchEvent('click')`: on Firefox the <g> centre hit-tests to the enclosing <svg>, bypassing a pointer click.
        await col0.dispatchEvent('click')

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})
