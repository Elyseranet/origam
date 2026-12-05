import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * OrigamChartCartesian — le trace suit-il la largeur du conteneur ? (#1317)
 * Migrated from `e2e/chart-cartesian-responsive-width.spec.ts` (#1727, L1).
 * Mesure dans un vrai navigateur : largeur de la boite du SVG vs largeur
 * occupee par ce qui est dessine dedans.
 */
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]

const SVG = '[data-cy="origam-chart-cartesian-responsive-960"] [data-cy="origam-chart-cartesian-svg"]'

for (const width of [900, 1400]) {
    test(`#1317 le trace occupe la largeur du conteneur a ${ width }px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await openBench(page, instance('html:div', {
            style: 'width: 960px; max-width: 100%; margin-bottom: 1rem',
            'data-cy': 'origam-chart-cartesian-responsive-960'
        }, {
            id: 'box',
            children: { default: [instance('OrigamChartCartesian', { type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, title: '960px container' }, { id: 'chart' })] }
        }))
        await page.locator(SVG).waitFor()

        const read = () => page.locator(SVG).evaluate((svg: SVGSVGElement) => {
            const box = svg.getBoundingClientRect()
            const all = Array.from(svg.querySelectorAll('path, line, rect, circle')) as SVGGraphicsElement[]
            const rects = all.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 || r.height > 0)
            const drawn = Math.max(...rects.map((r) => r.right)) - Math.min(...rects.map((r) => r.left))
            return { svgWidth: box.width, vbWidth: svg.viewBox.baseVal.width, gap: box.width - drawn, count: rects.length }
        })

        // the viewBox follows the measured width after the first paint
        await expect.poll(async () => { const m = await read(); return Math.abs(m.vbWidth - m.svgWidth) }, { timeout: 6000 }).toBeLessThan(2)
        const m = await read()
        expect(m.count).toBeGreaterThan(3)
        // 1 unite de viewBox = 1 px, et seules les marges de l'axe (~72) restent hors trace.
        expect(m.gap).toBeLessThan(90)
    })
}
