import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartSankey — migrated from `e2e/chart-sankey.spec.ts` (#1727, L1).
 * `fillHstNumber('Node Width')` → `setProps` on the mounted instance (the two
 * widths are now read on ONE mounted chart instead of two page loads); Events
 * tab → bench emit log; the `#node-label` slot of `Slots - node-label` is not
 * read by its assertions (node and link counts), so that Variant is a plain
 * scene on FIXTURE_ENERGY.
 */
const FIXTURE_ENERGY = [
    {
        name: 'Energy budget',
        data: [
            { from: 'Solar',   to: 'Grid',        value: 30 },
            { from: 'Wind',    to: 'Grid',        value: 25 },
            { from: 'Nuclear', to: 'Grid',        value: 20 },
            { from: 'Grid',    to: 'Residential', value: 35 },
            { from: 'Grid',    to: 'Industrial',  value: 25 },
            { from: 'Grid',    to: 'Commercial',  value: 15 }
        ]
    }
]
const FIXTURE_WEB_FUNNEL = [
    {
        name: 'Web funnel',
        data: [
            { from: 'Home',      to: 'Catalogue', value: 100 },
            { from: 'Catalogue', to: 'Cart',      value: 40 },
            { from: 'Catalogue', to: 'Exit',      value: 60 },
            { from: 'Cart',      to: 'Checkout',  value: 25 },
            { from: 'Cart',      to: 'Exit',      value: 15 },
            { from: 'Checkout',  to: 'Success',   value: 20 },
            { from: 'Checkout',  to: 'Failure',   value: 5 }
        ]
    }
]

const SANKEY = '[data-cy="origam-chart-sankey"]'
const NODES = `${ SANKEY } [data-cy^="origam-chart-sankey-node-"]`
const LINKS = `${ SANKEY } [data-cy^="origam-chart-sankey-link-"]`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartSankey', {
    series: FIXTURE_WEB_FUNNEL, title: 'Web funnel flow', subtitle: 'May 2026', height: 400, nodeWidth: 16, nodePadding: 8,
    linkOpacity: 0.4, showLabel: true, animated: true, animationDuration: 600, showLegend: false, legendPosition: 'bottom',
    showTooltip: true, colorScheme: []
}, { id: 'sankey' })

/** Variant « Functional » (animation off: the node width is read right after a prop change). */
const FUNCTIONAL = instance('OrigamChartSankey', {
    series: FIXTURE_WEB_FUNNEL, title: 'Web funnel flow', subtitle: 'May 2026', nodeWidth: 16, nodePadding: 8, linkOpacity: 0.4,
    showLabel: true, animated: false, showLegend: false, legendPosition: 'bottom', showTooltip: true
}, { id: 'sankey' })

/** Variant « Events - point-click ». */
const EVENTS = instance('OrigamChartSankey', { series: FIXTURE_WEB_FUNNEL, height: 360, title: 'Click a node or link' }, { id: 'sankey' })

test.describe('OrigamChartSankey — Default', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(SANKEY).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ SANKEY } svg`).first()
        await expect(svg).toBeVisible({ timeout: 8000 })
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders 7 node rects for the web funnel fixture (7 unique nodes)', async ({ page }) => {
        // Home, Catalogue, Cart, Exit, Checkout, Success, Failure = 7
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(NODES)).toHaveCount(7, { timeout: 8000 })
    })

    test('renders 7 link paths for the web funnel fixture (7 data entries)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(LINKS)).toHaveCount(7, { timeout: 8000 })
    })

    test('each link path has a non-empty d attribute starting with M', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const links = sandbox.locator(LINKS)
        await expect(links).toHaveCount(7, { timeout: 8000 })
        for (let i = 0; i < 7; i++) {
            const d = await links.nth(i).getAttribute('d')
            expect(d).toBeTruthy()
            expect(d!.startsWith('M')).toBe(true)
        }
    })

    test('each node rect has positive width and height attributes', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const nodes = sandbox.locator(NODES)
        await expect(nodes).toHaveCount(7, { timeout: 8000 })
        for (let i = 0; i < 7; i++) {
            expect(Number(await nodes.nth(i).getAttribute('width'))).toBeGreaterThan(0)
            expect(Number(await nodes.nth(i).getAttribute('height'))).toBeGreaterThan(0)
        }
    })
})

test.describe('OrigamChartSankey — energy budget fixture', () => {
    const ENERGY = instance('OrigamChartSankey', { series: FIXTURE_ENERGY, height: 380, title: 'Custom node label' }, { id: 'sankey' })

    test('renders 7 node rects for the energy budget fixture (7 unique nodes)', async ({ page }) => {
        // Solar, Wind, Nuclear, Grid, Residential, Industrial, Commercial = 7
        const sandbox = await openBench(page, ENERGY)
        await expect(sandbox.locator(NODES)).toHaveCount(7, { timeout: 8000 })
    })

    test('renders 6 link paths for the energy budget fixture (6 data entries)', async ({ page }) => {
        const sandbox = await openBench(page, ENERGY)
        await expect(sandbox.locator(LINKS)).toHaveCount(6, { timeout: 8000 })
    })
})

test.describe('OrigamChartSankey — nodeWidth / nodePadding', () => {
    test('compact node width (8) and spaced node width (32) are distinct', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        const firstNode = sandbox.locator(NODES).first()

        await setProps(page, 'sankey', { nodeWidth: 8 })
        await expect(firstNode).toBeVisible({ timeout: 8000 })
        await expect.poll(async () => Number(await firstNode.getAttribute('width')), { timeout: 6000 }).toBe(8)
        const compactWidth = Number(await firstNode.getAttribute('width'))

        await setProps(page, 'sankey', { nodeWidth: 32 })
        await expect.poll(async () => Number(await firstNode.getAttribute('width')), { timeout: 6000 }).toBeGreaterThan(compactWidth)
        const spacedWidth = Number(await firstNode.getAttribute('width'))

        expect(compactWidth).toBeLessThan(spacedWidth)
    })
})

test.describe('OrigamChartSankey — accessibility', () => {
    test('each node has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const nodes = sandbox.locator(NODES)
        await expect(nodes).toHaveCount(7, { timeout: 8000 })
        for (let i = 0; i < 7; i++) {
            await expect(nodes.nth(i)).toHaveAttribute('role', 'button')
            expect(await nodes.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each link has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const links = sandbox.locator(LINKS)
        await expect(links).toHaveCount(7, { timeout: 8000 })
        for (let i = 0; i < 7; i++) {
            await expect(links.nth(i)).toHaveAttribute('role', 'button')
            expect(await links.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each node is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const nodes = sandbox.locator(NODES)
        await expect(nodes).toHaveCount(7, { timeout: 8000 })
        for (let i = 0; i < 7; i++) {
            await expect(nodes.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })

    test('each link is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const links = sandbox.locator(LINKS)
        await expect(links).toHaveCount(7, { timeout: 8000 })
        for (let i = 0; i < 7; i++) {
            await expect(links.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })
})

test.describe('OrigamChartSankey — labels', () => {
    test('label text elements are present when showLabel is true (default)', async ({ page }) => {
        // One label per node: 7 unique nodes
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(`${ SANKEY } [data-cy^="origam-chart-sankey-label-"]`)).toHaveCount(7, { timeout: 6000 })
    })
})

test.describe('OrigamChartSankey — emit', () => {
    test('clicking a node appends a point-click line to the log', async ({ page }) => {
        const sandbox = await openBench(page, EVENTS)
        const nodes = sandbox.locator('[data-cy^="origam-chart-sankey-node-"]')
        await expect(nodes.first()).toBeVisible({ timeout: 8000 })
        await nodes.first().click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })

    test('clicking a link appends a point-click line to the log', async ({ page }) => {
        const sandbox = await openBench(page, EVENTS)
        const links = sandbox.locator('[data-cy^="origam-chart-sankey-link-"]')
        await expect(links.first()).toBeVisible({ timeout: 8000 })
        await links.first().click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChartSankey — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartSankey', { series: [], height: 320, title: 'Empty state' }, {
            id: 'sankey',
            slotTexts: { empty: 'No flow data available for this period.' }
        }))
        const empty = sandbox.locator('[data-cy="origam-chart-sankey-empty"]')
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No flow data')
    })
})

test.describe('OrigamChartSankey — linkOpacity', () => {
    test('link paths carry a fillOpacity style attribute', async ({ page }) => {
        // The sankey renders links as filled ribbons (fill + fill-opacity, stroke: none): `linkOpacity` lands as fill-opacity.
        const sandbox = await openBench(page, FUNCTIONAL)
        const links = sandbox.locator(LINKS)
        await expect(links.first()).toBeVisible({ timeout: 8000 })

        const style = await links.first().getAttribute('style')
        expect(style).toBeTruthy()
        expect(style).toContain('fill-opacity')
    })
})
