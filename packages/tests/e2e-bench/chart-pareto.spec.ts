import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartPareto — migrated from `e2e/chart-pareto.spec.ts` (#1727, L1).
 * Controls (`toggleHstCheckbox` / `selectHstOption`) → `setProps` on the
 * mounted instance; Events tab → bench emit log (the payload, `Bad welding`
 * included, is what the log shows).
 */
const DEFECT_DATA = [
    { category: 'Bad welding', value: 89 },
    { category: 'Wrong size', value: 66 },
    { category: 'Loose fastener', value: 52 },
    { category: 'Surface scratch', value: 41 },
    { category: 'Bent frame', value: 28 },
    { category: 'Misalignment', value: 19 },
    { category: 'Paint chip', value: 14 },
    { category: 'Cracking', value: 9 },
    { category: 'Discoloration', value: 6 },
    { category: 'Other', value: 4 }
]
const FIXTURE_DEFECTS = [
    { name: 'Defect causes', data: DEFECT_DATA }
]

const CHART = '[data-cy="origam-chart-pareto"]'
const BARS = `${ CHART } [data-cy^="origam-chart-pareto-bar-"]`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartPareto', {
    series: FIXTURE_DEFECTS, height: 400, animated: true, showLegend: true, showTooltip: true, showAxis: true, showGrid: true,
    showLine: true, showLabel: false, legendPosition: 'bottom', barGap: 4, barColor: 'primary', lineColor: 'danger',
    title: 'Defect Causes — Pareto Analysis', subtitle: 'Sorted by frequency (descending)'
}, { id: 'pareto' })

/** Variant « Design » (its init-state). */
const DESIGN = instance('OrigamChartPareto', {
    series: FIXTURE_DEFECTS, height: 400, barColor: 'primary', lineColor: 'danger', barGap: 4, showAxis: true, showGrid: true,
    showLabel: false, showLine: true, legendPosition: 'bottom', showLegend: true
}, { id: 'pareto' })

test.describe('OrigamChartPareto — Default', () => {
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

    test('renders exactly 10 bars (defect causes fixture has 10 categories)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(BARS)).toHaveCount(10, { timeout: 6000 })
    })

    test('each bar has positive width and height attributes', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const bars = sandbox.locator(BARS)
        await expect(bars).toHaveCount(10, { timeout: 6000 })
        for (let i = 0; i < 10; i++) {
            expect(Number(await bars.nth(i).getAttribute('width'))).toBeGreaterThan(0)
            expect(Number(await bars.nth(i).getAttribute('height'))).toBeGreaterThan(0)
        }
    })

    test('first bar (Bad welding=89) is taller than last bar (Other=4)', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartPareto', { ...DEFAULT.props, animated: false }, { id: 'pareto' }))
        const bars = sandbox.locator(BARS)
        await expect(bars).toHaveCount(10, { timeout: 6000 })

        const hFirst = Number(await bars.nth(0).getAttribute('height'))
        const hLast = Number(await bars.nth(9).getAttribute('height'))
        expect(hFirst).toBeGreaterThan(hLast * 5)
    })

    test('cumulative line path is present by default', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-line"]`)).toHaveCount(1, { timeout: 6000 })
    })

    test('cumulative dots are rendered for each bar (10 dots)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(`${ CHART } [data-cy^="origam-chart-pareto-dot-"]`)).toHaveCount(10, { timeout: 6000 })
    })
})

test.describe('OrigamChartPareto — Prop showLine', () => {
    test('cumulative line is visible when showLine=true', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await expect(sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-line"]`)).toHaveCount(1, { timeout: 6000 })
    })

    test('cumulative line is absent when showLine=false', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const line = sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-line"]`)
        await expect(line).toHaveCount(1, { timeout: 6000 }) // there was a line to remove
        await setProps(page, 'pareto', { showLine: false })
        await expect(line).toHaveCount(0, { timeout: 6000 })
    })

    test('right y-axis is absent when showLine=false', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const rightAxis = sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-axis-y-right"]`)
        await expect(rightAxis).toHaveCount(1, { timeout: 6000 }) // there was an axis to remove
        await setProps(page, 'pareto', { showLine: false })
        await expect(rightAxis).toHaveCount(0, { timeout: 6000 })
    })
})

test.describe('OrigamChartPareto — Prop showLabel', () => {
    test('no bar-label elements when showLabel=false (default)', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await expect(sandbox.locator(BARS)).toHaveCount(10, { timeout: 6000 })
        await expect(sandbox.locator(`${ CHART } [data-cy^="origam-chart-pareto-label-"]`)).toHaveCount(0, { timeout: 6000 })
    })

    test('10 bar-label elements when showLabel=true', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'pareto', { showLabel: true })
        await expect(sandbox.locator(`${ CHART } [data-cy^="origam-chart-pareto-label-"]`)).toHaveCount(10, { timeout: 6000 })
    })
})

test.describe('OrigamChartPareto — Slot empty', () => {
    const EMPTY = instance('OrigamChartPareto', { series: [], height: 300, title: 'Empty state' }, {
        id: 'pareto',
        slotTexts: { empty: 'No defect data available for the selected period.' }
    })

    test('custom empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        const empty = sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-empty"]`)
        await expect(empty).toBeVisible({ timeout: 8000 })
        await expect(empty).toContainText('No defect data available')
    })

    test('no bars rendered when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, EMPTY)
        await expect(sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-empty"]`)).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator(BARS)).toHaveCount(0, { timeout: 6000 })
    })
})

test.describe('OrigamChartPareto — Emit point-click', () => {
    const EVENTS = instance('OrigamChartPareto', { series: FIXTURE_DEFECTS, height: 320, title: 'Click a column' }, { id: 'pareto' })

    test('clicking a bar appends a line to the event log', async ({ page }) => {
        const sandbox = await openBench(page, EVENTS)
        await sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-bar-0"]`).click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })

    test('clicked bar carries correct x value in the log', async ({ page }) => {
        // The bench log carries the event NAME only: `test:ChartParetoPointClick` prints the payload (see the fixture).
        const sandbox = await openBench(page, instance('test:ChartParetoPointClick', {}, { id: 'pareto-payload' }))
        await sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-bar-0"]`).click()

        await expect(sandbox.locator('[data-cy="chart-point-click-payload"]')).toContainText('Bad welding', { timeout: 4000 })
    })
})

test.describe('OrigamChartPareto — ARIA', () => {
    test('each bar rect has aria-label with category and cumulative info', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const firstBar = sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-bar-0"]`)
        await expect(firstBar).toBeVisible({ timeout: 6000 })
        const ariaLabel = await firstBar.getAttribute('aria-label')
        expect(ariaLabel).toContain('Bad welding')
        expect(ariaLabel).toContain('%')
    })

    test('each bar rect has role=button for keyboard navigation', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(`${ CHART } [data-cy="origam-chart-pareto-bar-0"]`)).toHaveAttribute('role', 'button')
    })
})

/**
 * #620 — le canal CLASSE de margin/padding, mesure en NAVIGATEUR. `useMargin`
 * scinde sa sortie : la forme d'echelle (`margin="4"`) emet SEULEMENT une
 * classe utilitaire. Le spec Vitest voisin prouve que la CLASSE est emise ;
 * celui-ci prouve qu'elle PEINT (jsdom ne resout jamais un `var()`).
 * Valeur ABSOLUE : `.origam--m-4` resout `var(--origam-space---4)` = 16px.
 */
test.describe('OrigamChartPareto — margin/padding par classe utilitaire (#620)', () => {
    test('margin="4" emet .origam--m-4 ET peint 16px', async ({ page }) => {
        await openBench(page, DESIGN)
        await setProps(page, 'pareto', { margin: '4' })

        const host = page.locator(CHART).first()
        await expect(host).toHaveClass(/origam--m-4/)
        await expect(host).toHaveCSS('margin-top', '16px')
        await expect(host).toHaveCSS('margin-left', '16px')
    })

    /**
     * Garde de la cascade du `padding` d'echelle : la regle scopee du composant
     * (specificite (0,2,0)) battait l'utilitaire (0,1,0) ; `c1df28ab5` l'a passee
     * sous `:where(&)` et ce test garde la reparation (`16px`).
     */
    test('padding="4" emet .origam--p-4 et la classe gagne la cascade sur la regle scopee', async ({ page }) => {
        await openBench(page, DESIGN)
        await setProps(page, 'pareto', { padding: '4' })

        const host = page.locator(CHART).first()
        await expect(host).toHaveClass(/origam--p-4/) // la classe est emise (#620)
        await expect(host).toHaveCSS('padding-top', '16px') // ... et elle peint (:where)
    })

    test('le canal INLINE du padding, lui, n\'est pas masque', async ({ page }) => {
        // Contre-epreuve : le blocage ci-dessus tient a la specificite d'une regle de feuille, pas a un `padding` mort.
        await openBench(page, DESIGN)
        const host = page.locator(CHART).first()
        await expect(host).toBeVisible({ timeout: 6000 })

        const painted = await host.evaluate((el) => {
            el.setAttribute('style', 'padding: 16px')

            return getComputedStyle(el).paddingTop
        })

        expect(painted).toBe('16px')
    })
})
