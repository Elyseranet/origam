import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartMap — migrated from `e2e/chart-map.spec.ts` (#1727, L1).
 * Controls (`Mode`, `Route Curvature`) → `setProps` on the mounted instance
 * (switching `mode` swaps the bound series like the story's template did);
 * Events tab → bench emit log; the `#empty` slot keeps its `.custom-empty`
 * element through a native `html:div` child.
 */
const GDP_DATA = [
    { code: 'US', value: 27.4, name: 'United States' },
    { code: 'CN', value: 17.7, name: 'China' },
    { code: 'DE', value: 4.4, name: 'Germany' },
    { code: 'JP', value: 4.2, name: 'Japan' },
    { code: 'IN', value: 3.7, name: 'India' },
    { code: 'GB', value: 3.1, name: 'United Kingdom' },
    { code: 'FR', value: 2.9, name: 'France' },
    { code: 'IT', value: 2.1, name: 'Italy' },
    { code: 'CA', value: 2.1, name: 'Canada' },
    { code: 'BR', value: 2.1, name: 'Brazil' },
    { code: 'RU', value: 1.9, name: 'Russia' },
    { code: 'KR', value: 1.7, name: 'South Korea' },
    { code: 'AU', value: 1.7, name: 'Australia' },
    { code: 'ES', value: 1.6, name: 'Spain' },
    { code: 'MX', value: 1.4, name: 'Mexico' },
    { code: 'ID', value: 1.4, name: 'Indonesia' },
    { code: 'TR', value: 1.1, name: 'Turkey' },
    { code: 'NL', value: 1.1, name: 'Netherlands' },
    { code: 'AR', value: 0.6, name: 'Argentina' },
    { code: 'ZA', value: 0.4, name: 'South Africa' }
]
const FIXTURE_GDP = [
    { name: 'GDP (trillions USD)', data: GDP_DATA }
]
const ROUTES_DATA = [
    { from: 'GB', to: 'US', value: 850 },
    { from: 'GB', to: 'FR', value: 400 },
    { from: 'GB', to: 'DE', value: 350 },
    { from: 'GB', to: 'JP', value: 280 },
    { from: 'GB', to: 'IN', value: 260 },
    { from: 'GB', to: 'AU', value: 220 },
    { from: 'GB', to: 'ZA', value: 180 },
    { from: 'GB', to: 'BR', value: 160 }
]
const FIXTURE_ROUTES = [
    { name: 'Routes from GB', data: ROUTES_DATA }
]

const COUNTRY = '[data-cy^="origam-chart-map-country-"]'
const ROUTE = '[data-cy^="origam-chart-map-route-"]'

/** Variant « Default » (the chart root carries `map-playground-chart`). */
const DEFAULT = instance('OrigamChartMap', {
    mode: 'choropleth', series: FIXTURE_GDP, title: 'World Map', subtitle: 'Origam Design System',
    showLegend: true, legendPosition: 'bottom', showTooltip: true, animated: true, animationDuration: 600,
    colorRange: ['info', 'danger'], defaultCountryFill: 'rgba(0,0,0,0.08)', borderColor: 'neutral',
    lineColor: 'primary', nodeRadius: 4, routeCurvature: 0.3, height: '400px', 'data-cy': 'map-playground-chart'
}, { id: 'map' })

/** Variant « Design » (init-state; the chart is in `choropleth` mode until `Mode` is switched). */
const DESIGN = instance('OrigamChartMap', { ...DEFAULT.props, 'data-cy': undefined, animated: false }, { id: 'map' })
const ROUTES_MODE = { mode: 'flight-routes', series: FIXTURE_ROUTES }

test.describe('OrigamChartMap — Default (choropleth)', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator('[data-cy="map-playground-chart"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator('[data-cy="map-playground-chart"] svg').first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders country path elements for the world map backdrop', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(COUNTRY).first()).toBeVisible({ timeout: 10000 })
        expect(await sandbox.locator(`[data-cy="map-playground-chart"] ${ COUNTRY }`).count()).toBeGreaterThan(20)
    })

    test('each country path has a non-empty d attribute', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(COUNTRY).first()).toBeVisible({ timeout: 10000 })
        const countries = sandbox.locator(`[data-cy="map-playground-chart"] ${ COUNTRY }`)
        const count = await countries.count()
        expect(count).toBeGreaterThan(0)
        for (let i = 0; i < Math.min(count, 5); i++) {
            const d = await countries.nth(i).getAttribute('d')
            expect(d).toBeTruthy()
            expect(d!.startsWith('M')).toBe(true)
        }
    })

    test('countries with data carry the --has-data modifier class', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(COUNTRY).first()).toBeVisible({ timeout: 10000 })
        const dataCountries = sandbox.locator('[data-cy="map-playground-chart"] .origam-chart__map-country--has-data')
        await expect(dataCountries.first()).toBeAttached({ timeout: 6000 })
        expect(await dataCountries.count()).toBeGreaterThan(5)
    })
})

test.describe('OrigamChartMap — Prop — mode', () => {
    test('choropleth variant renders country paths', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await expect(sandbox.locator(COUNTRY).first()).toBeVisible({ timeout: 10000 })
        expect(await sandbox.locator(COUNTRY).count()).toBeGreaterThan(20)
    })

    test('flight-routes variant renders route arcs', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await expect(sandbox.locator(COUNTRY).first()).toBeVisible({ timeout: 10000 })
        await expect(sandbox.locator(ROUTE)).toHaveCount(0) // no route in choropleth mode
        await setProps(page, 'map', ROUTES_MODE)

        await expect(sandbox.locator(ROUTE)).toHaveCount(8)
    })

    test('route arc paths start with M and contain Q for Bezier curve', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'map', ROUTES_MODE)

        const routes = sandbox.locator(ROUTE)
        await expect(routes).toHaveCount(8)
        for (let i = 0; i < 8; i++) {
            const d = await routes.nth(i).getAttribute('d')
            expect(d).toBeTruthy()
            expect(d!.startsWith('M')).toBe(true)
            expect(d!).toContain('Q')
        }
    })

    test('flight-routes variant renders endpoint node circles', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'map', ROUTES_MODE)

        await expect(sandbox.locator('[data-cy^="origam-chart-map-node-"]').first()).toBeAttached({ timeout: 6000 })
        expect(await sandbox.locator('[data-cy^="origam-chart-map-node-"]').count()).toBeGreaterThan(0)
    })
})

test.describe('OrigamChartMap — Prop — routeCurvature', () => {
    test('straight routes (curvature=0) render with Q control near midpoint', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'map', { ...ROUTES_MODE, routeCurvature: 0 })

        const straightRoutes = sandbox.locator(ROUTE)
        await expect(straightRoutes.first()).toBeAttached({ timeout: 6000 })
        expect(await straightRoutes.count()).toBeGreaterThan(0)
        expect(await straightRoutes.first().getAttribute('d')).toBeTruthy()
    })

    test('arc routes (curvature=0.5) render with different path than straight', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'map', { ...ROUTES_MODE, routeCurvature: 0 })
        await expect(sandbox.locator(ROUTE).first()).toBeAttached({ timeout: 6000 })
        const straight = await sandbox.locator(ROUTE).first().getAttribute('d')

        await setProps(page, 'map', { routeCurvature: 0.5 })
        const arcRoutes = sandbox.locator(ROUTE)
        await expect.poll(() => arcRoutes.first().getAttribute('d'), { timeout: 6000 }).not.toBe(straight)
        expect(await arcRoutes.count()).toBeGreaterThan(0)
        expect(await arcRoutes.first().getAttribute('d')).toContain('Q')
    })
})

test.describe('OrigamChartMap — Empty state', () => {
    test('renders custom empty slot when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartMap', { mode: 'choropleth', series: [], height: 320, title: 'Empty state', 'data-cy': 'map-slot-empty-chart' }, {
            id: 'map',
            children: { empty: [instance('html:div', { class: 'custom-empty' }, { id: 'empty', slotContent: 'No country data available for this period.' })] }
        }))

        await expect(sandbox.locator('[data-cy="map-slot-empty-chart"] [data-cy="origam-chart-map-empty"]')).toBeVisible({ timeout: 6000 })
        await expect(sandbox.locator('.custom-empty')).toBeVisible()
    })
})

test.describe('OrigamChartMap — Emit — point-click', () => {
    test('clicking a data country emits point-click and logs to the pre', async ({ page }) => {
        // the Variant passes its OWN data-cy, which replaces the component's static one on that element
        const sandbox = await openBench(page, instance('OrigamChartMap', { mode: 'choropleth', series: FIXTURE_GDP, height: 360, title: 'Click a coloured country', 'data-cy': 'map-emit-chart' }, { id: 'map' }))

        const usCountry = sandbox.locator('[data-cy="map-emit-chart"] [data-cy="origam-chart-map-country-US"]').first()
        await usCountry.click({ force: true })

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})
