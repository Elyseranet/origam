import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartSparkline — migrated from `e2e/chart-sparkline.spec.ts`
 * (#1727, L1). `selectHstOption` / `toggleHstCheckbox` → `setProps` on the
 * mounted instance. The three « Use case — stock prices table » tests were
 * `test.fixme` in the Histoire version (the story had no such Variant any
 * more) and stay `test.fixme` here: there is no fixture to port.
 */
const FIXTURE_SALES = [
    { name: 'Monthly sales', data: [18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42, 45] }
]

const ROOT = '[data-cy="origam-chart-sparkline"]'

/** Variant « Default » (its init-state). */
const DEFAULT = instance('OrigamChartSparkline', {
    type: 'line', series: FIXTURE_SALES, color: 'primary', lineWidth: 1.5, showMarkers: false, showMin: false, showMax: false,
    showLast: true, markerSize: 2.5, showTooltip: false, animated: false, animationDuration: 600, width: 120, height: 30
}, { id: 'spark' })

/** Variant « Design » (its init-state; the series is bound in the template). */
const DESIGN = instance('OrigamChartSparkline', {
    type: 'line', series: FIXTURE_SALES, color: 'primary', lineWidth: 1.5, showMarkers: false, showMin: false, showMax: false,
    showLast: true, markerSize: 2.5, width: 120, height: 30, animated: false
}, { id: 'spark' })

test.describe('OrigamChartSparkline', () => {
    test.describe('Default variant', () => {
        test('renders sparkline SVG element', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator('[data-cy="origam-chart-sparkline-svg"]').first()).toBeVisible()
        })

        test('SVG has correct viewBox', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            const svg = sandbox.locator('[data-cy="origam-chart-sparkline-svg"]').first()
            await expect(svg).toBeVisible({ timeout: 8000 })
            expect(await svg.getAttribute('viewBox')).toBe('0 0 120 30')
        })

        test('renders line path by default', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator('[data-cy="origam-chart-sparkline-line"]').first()).toBeVisible()
        })

        test('last marker is visible by default', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator('[data-cy="origam-chart-sparkline-special-last"]').first()).toBeVisible()
        })
    })

    test.describe('Design Variant — type control', () => {
        test('renders each of the four type variants without error', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const root = sandbox.locator(ROOT).first()

            for (const type of ['line', 'area', 'column', 'bar']) {
                await setProps(page, 'spark', { type })
                await expect(root).toBeVisible({ timeout: 8000 })
            }
        })

        test('line type renders a path element', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            await setProps(page, 'spark', { type: 'line' })
            await expect(sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-line"]`).first()).toBeVisible({ timeout: 8000 })
        })

        test('area type renders both line and area paths', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            await setProps(page, 'spark', { type: 'area' })
            await expect(sandbox.locator(`${ ROOT } .origam-chart-sparkline__area`).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator(`${ ROOT } .origam-chart-sparkline__line`).first()).toBeVisible()
        })

        test('column type renders rect elements', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            await setProps(page, 'spark', { type: 'column' })
            await expect(sandbox.locator(`${ ROOT } .origam-chart-sparkline__bar`).first()).toBeVisible({ timeout: 8000 })
        })

        test('bar type renders horizontal rect elements', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            await setProps(page, 'spark', { type: 'bar' })
            await expect(sandbox.locator(`${ ROOT } .origam-chart-sparkline__bar--horizontal`).first()).toBeVisible({ timeout: 8000 })
        })

        test('column bars have positive height', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            await setProps(page, 'spark', { type: 'column' })

            const firstBar = sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-bar-0"]`).first()
            await expect(firstBar).toBeVisible({ timeout: 8000 })
            expect(parseFloat((await firstBar.getAttribute('height')) ?? '0')).toBeGreaterThan(0)
        })
    })

    test.describe('Design Variant — marker controls', () => {
        test('renders min and max markers once toggled on, distinct from each other', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            // showMin / showMax are off in the init-state: nothing to find before the toggle
            await expect(sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-special-last"]`).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-special-min"]`)).toHaveCount(0)
            await setProps(page, 'spark', { showMin: true, showMax: true })

            const min = sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-special-min"]`).first()
            const max = sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-special-max"]`).first()
            await expect(min).toBeVisible({ timeout: 8000 })
            await expect(max).toBeVisible()

            const minCy = await min.getAttribute('cy')
            const maxCy = await max.getAttribute('cy')
            expect(minCy).not.toBeNull()
            expect(maxCy).not.toBeNull()
            expect(minCy).not.toBe(maxCy)
        })

        test('last marker is visible by default (showLast=true on Design init-state)', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            await expect(sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-special-last"]`).first()).toBeVisible({ timeout: 8000 })
        })
    })

    test.describe('Design Variant — color control', () => {
        test('renders three colour variants without error', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const root = sandbox.locator(ROOT).first()

            for (const color of ['primary', 'success', 'danger']) {
                await setProps(page, 'spark', { color })
                await expect(root).toBeVisible({ timeout: 8000 })
            }
        })
    })

    test.describe('Use case — stock prices table [REMOVED FROM STORY]', () => {
        test('renders all five tickers', () => {
            test.fixme(true, 'Story no longer has any stock-prices-table fixture/Variant — nothing to port from Histoire (see e2e/chart-sparkline.spec.ts history)')
        })

        test('each stock row contains a sparkline SVG', () => {
            test.fixme(true, 'Story no longer has any stock-prices-table fixture/Variant — nothing to port from Histoire (see e2e/chart-sparkline.spec.ts history)')
        })

        test('table has correct accessible structure', () => {
            test.fixme(true, 'Story no longer has any stock-prices-table fixture/Variant — nothing to port from Histoire (see e2e/chart-sparkline.spec.ts history)')
        })
    })

    test.describe('Slots - Empty', () => {
        test('renders empty slot when series is empty', async ({ page }) => {
            const sandbox = await openBench(page, instance('OrigamChartSparkline', { type: 'line', series: [], color: 'primary', width: 120, height: 30 }, {
                id: 'spark',
                children: { empty: [instance('html:span', { class: 'custom-empty' }, { id: 'empty', slotContent: 'N/A' })] }
            }))
            await expect(sandbox.locator(ROOT).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator(`${ ROOT } [data-cy="origam-chart-sparkline-empty"]`).first()).toBeVisible({ timeout: 4000 })
        })
    })

    test.describe('Accessibility', () => {
        test('sparkline uses figure element (semantic HTML)', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            const figure = sandbox.locator(ROOT).first()
            await expect(figure).toBeVisible({ timeout: 8000 })
            expect(await figure.evaluate((el) => el.tagName.toLowerCase())).toBe('figure')
        })

        test('SVG has role="group" and aria-label', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            const svg = sandbox.locator('[data-cy="origam-chart-sparkline-svg"]').first()
            await expect(svg).toBeVisible({ timeout: 8000 })

            await expect(svg).toHaveAttribute('role', 'group')
            expect(await svg.getAttribute('aria-label')).toBeTruthy()
        })

        test('SVG contains title element for screen readers', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            const svg = sandbox.locator('[data-cy="origam-chart-sparkline-svg"]').first()
            await expect(svg).toBeVisible({ timeout: 8000 })
            await expect(svg.locator('title')).toHaveCount(1)
        })
    })
})
