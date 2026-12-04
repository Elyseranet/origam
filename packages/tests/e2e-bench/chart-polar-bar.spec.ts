import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartPolarBar — migrated from `e2e/chart-polar-bar.spec.ts` (#1727,
 * L1). Controls → `setProps` on the mounted instance; Events tab → bench emit
 * log; the scoped `#tooltip` slot goes through `test:ChartPolarBarTooltipSlot`.
 * `animated: false` on the scenes whose wedge path is read right after a prop
 * change.
 */
const FIXTURE_WEEKLY_CATEGORIES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FIXTURE_WEEKLY = [
    { name: 'Activity (hrs)', data: [8, 9, 7, 8, 10, 4, 3] }
]

const CHART = '[data-cy="origam-chart-polar-bar"]'
const WEDGES = `${ CHART } [data-cy^="origam-chart-polar-bar-wedge-"]`
const WEDGE_0 = `${ CHART } [data-cy="origam-chart-polar-bar-wedge-0"]`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartPolarBar', {
    series: FIXTURE_WEEKLY, categories: FIXTURE_WEEKLY_CATEGORIES, height: 400, innerRadius: 0.1, startAngle: 0, gap: 0.02,
    animated: true, animationDuration: 600, showLabel: true, showValue: false, showLegend: true, showTooltip: true,
    legendPosition: 'bottom', title: 'Hours of activity', subtitle: 'By day of week'
}, { id: 'pbar' })

/** Variant « Functional » (its init-state). */
const FUNCTIONAL = instance('OrigamChartPolarBar', {
    series: FIXTURE_WEEKLY, categories: FIXTURE_WEEKLY_CATEGORIES, height: 400, innerRadius: 0.1, startAngle: 0, gap: 0.02,
    animated: false, showLabel: true, showValue: false, showLegend: true, showTooltip: true, legendPosition: 'bottom'
}, { id: 'pbar' })

/** Variant « Design » (init-state `{ height: 400 }`). */
const DESIGN = instance('OrigamChartPolarBar', { series: FIXTURE_WEEKLY, categories: FIXTURE_WEEKLY_CATEGORIES, height: 400, animated: false }, { id: 'pbar' })

/** Variant « Events - point-click ». */
const EVENTS = instance('OrigamChartPolarBar', { series: FIXTURE_WEEKLY, categories: FIXTURE_WEEKLY_CATEGORIES, height: 360, title: 'Click a wedge' }, { id: 'pbar' })

test.describe('OrigamChartPolarBar', () => {
    test.describe('Default variant — playground renders 7 wedges', () => {
        test('SVG is present and has 7 wedge paths', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator(WEDGES)).toHaveCount(7, { timeout: 6000 })
        })

        test('each wedge has a non-empty d attribute', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            const wedges = sandbox.locator(WEDGES)
            await expect(wedges).toHaveCount(7, { timeout: 6000 })
            for (let i = 0; i < 7; i++) {
                const d = await wedges.nth(i).getAttribute('d')
                expect(d).toBeTruthy()
                expect(d!.length).toBeGreaterThan(10)
            }
        })

        test('wedge click appends a point-click line to the event log', async ({ page }) => {
            const sandbox = await openBench(page, EVENTS)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            await sandbox.locator(WEDGE_0).first().click()

            await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
        })
    })

    test.describe('Prop — innerRadius', () => {
        test('innerRadius=0 wedge reaches SVG center (d starts with "M 0,0")', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            await setProps(page, 'pbar', { innerRadius: 0 })
            await expect(sandbox.locator(WEDGE_0).first()).toHaveAttribute('d', /M 0,0/, { timeout: 6000 })
        })

        test('innerRadius=0.4 wedge d attribute does NOT start with M 0,0', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            await expect(sandbox.locator(WEDGE_0).first()).toBeVisible({ timeout: 6000 })
            await setProps(page, 'pbar', { innerRadius: 0.4 })

            const wedge04 = sandbox.locator(WEDGE_0).first()
            await expect(wedge04).toHaveAttribute('d', /^M /, { timeout: 6000 })
            expect(await wedge04.getAttribute('d')).not.toMatch(/^M 0,0/)
        })

        test('d paths differ between innerRadius=0 and innerRadius=0.4', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const wedge0 = sandbox.locator(WEDGE_0).first()

            await setProps(page, 'pbar', { innerRadius: 0 })
            await expect(wedge0).toHaveAttribute('d', /M 0,0/, { timeout: 6000 })
            const d0 = await wedge0.getAttribute('d')

            await setProps(page, 'pbar', { innerRadius: 0.4 })
            await expect.poll(() => wedge0.getAttribute('d'), { timeout: 6000 }).not.toBe(d0)
        })
    })

    test.describe('Prop — startAngle', () => {
        test('three angle values each render 7 wedges', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const wedges = sandbox.locator(WEDGES)

            for (const angle of [0, -Math.PI / 2, Math.PI / 4]) {
                await setProps(page, 'pbar', { startAngle: angle })
                await expect(wedges).toHaveCount(7, { timeout: 6000 })
            }
        })

        test('first wedge d attribute differs across startAngle values', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const wedge0 = sandbox.locator(WEDGE_0).first()
            await expect(wedge0).toBeVisible({ timeout: 6000 })
            const d0 = await wedge0.getAttribute('d')

            await setProps(page, 'pbar', { startAngle: -Math.PI / 2 })
            await expect.poll(() => wedge0.getAttribute('d'), { timeout: 6000 }).not.toBe(d0)
            const dNeg = await wedge0.getAttribute('d')

            await setProps(page, 'pbar', { startAngle: Math.PI / 4 })
            await expect.poll(() => wedge0.getAttribute('d'), { timeout: 6000 }).not.toBe(dNeg)
            const dPos = await wedge0.getAttribute('d')

            expect(d0).not.toBe(dNeg)
            expect(d0).not.toBe(dPos)
        })
    })

    test.describe('Prop — gap', () => {
        test('gap=0 and gap=0.05 produce different d paths', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const wedge0 = sandbox.locator(WEDGE_0).first()

            await setProps(page, 'pbar', { gap: 0 })
            await expect(wedge0).toBeVisible({ timeout: 6000 })
            await expect.poll(async () => (await wedge0.getAttribute('d')) ?? '', { timeout: 6000 }).not.toBe('')
            const d0 = await wedge0.getAttribute('d')

            await setProps(page, 'pbar', { gap: 0.05 })
            await expect.poll(() => wedge0.getAttribute('d'), { timeout: 6000 }).not.toBe(d0)
        })
    })

    test.describe('Prop — colorScheme', () => {
        test('changing colorScheme still renders 7 wedges', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const wedges = sandbox.locator(WEDGES)
            await expect(wedges).toHaveCount(7, { timeout: 6000 })

            await setProps(page, 'pbar', { colorScheme: ['indigo'] })
            await expect(wedges).toHaveCount(7, { timeout: 6000 })
        })

        test('indigo ramp first wedge fill differs from intent default', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const wedge0 = sandbox.locator(WEDGE_0).first()
            await expect(wedge0).toBeVisible({ timeout: 6000 })
            const defaultStyle = await wedge0.getAttribute('style')

            await setProps(page, 'pbar', { colorScheme: ['indigo'] })
            await expect.poll(() => wedge0.getAttribute('style'), { timeout: 6000 }).not.toBe(defaultStyle)
        })
    })

    test.describe('Slots - Empty', () => {
        const EMPTY = instance('OrigamChartPolarBar', { series: [], categories: [], height: 320, title: 'Empty state' }, {
            id: 'pbar',
            slotTexts: { empty: 'No activity data available for this period.' }
        })

        test('custom empty slot text is rendered when series is empty', async ({ page }) => {
            const sandbox = await openBench(page, EMPTY)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            const empty = sandbox.locator(`${ CHART } [data-cy="origam-chart-polar-bar-empty"]`).first()
            await expect(empty).toBeVisible()
            await expect(empty).toContainText('No activity data available')
        })

        test('no wedge paths are rendered in empty state', async ({ page }) => {
            const sandbox = await openBench(page, EMPTY)
            await expect(sandbox.locator(`${ CHART } [data-cy="origam-chart-polar-bar-empty"]`).first()).toBeVisible({ timeout: 8000 })
            await expect(sandbox.locator(WEDGES)).toHaveCount(0)
        })
    })

    test.describe('Slots - Tooltip', () => {
        test('custom tooltip appears on wedge hover', async ({ page }) => {
            const sandbox = await openBench(page, instance('test:ChartPolarBarTooltipSlot', {}, { id: 'pbar-tip' }))
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            await sandbox.locator(WEDGE_0).first().hover()

            const tooltip = sandbox.locator('.custom-tooltip').first()
            await expect(tooltip).toBeVisible()
            await expect(tooltip).toContainText('hrs')
        })
    })

    test.describe('Events - point-click', () => {
        test('clicking a wedge fires point-click and logs the event', async ({ page }) => {
            const sandbox = await openBench(page, EVENTS)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            await sandbox.locator(`${ CHART } [data-cy="origam-chart-polar-bar-wedge-2"]`).first().click()

            await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
        })

        test('keyboard Enter on a wedge fires point-click', async ({ page }) => {
            const sandbox = await openBench(page, EVENTS)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            const wedge = sandbox.locator(WEDGE_0).first()
            await wedge.focus()
            await page.keyboard.press('Enter')

            await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
        })
    })

    test.describe('Accessibility', () => {
        test('wedge paths have role=button and aria-label', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            const wedge = sandbox.locator(WEDGE_0).first()
            await expect(wedge).toHaveAttribute('role', 'button')
            const label = await wedge.getAttribute('aria-label')
            expect(label).toBeTruthy()
            expect(label).toContain(':')
        })

        test('SVG has role=group', async ({ page }) => {
            const sandbox = await openBench(page, DEFAULT)
            await expect(sandbox.locator(CHART).first()).toBeVisible({ timeout: 8000 })

            await expect(sandbox.locator(`${ CHART } [data-cy="origam-chart-polar-bar-svg"]`).first()).toHaveAttribute('role', 'group')
        })
    })
})
